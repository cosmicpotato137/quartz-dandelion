// Stage 2: draw a Scene into one WebGL2 canvas. Back to front, for each layer (the background, then
// the hover highlight): membrane (field accumulation, then composite) or plain lines, arrows,
// nodes. Then labels, over everything.

import {
  ARROW_FS,
  ARROW_VS,
  COMPOSITE_FS,
  FIELD_CUTOFF,
  FIELD_FS,
  FIELD_VS,
  FULLSCREEN_VS,
  LABEL_FS,
  LABEL_VS,
  LINE_FS,
  LINE_VS,
  NODE_FS,
  NODE_VS,
} from "./shaders";
import { labelClipFeather } from "./lens";
import {
  ARROW_STRIDE,
  FIELD_STRIDE,
  LABEL_STRIDE,
  LINE_STRIDE,
  NODE_STRIDE,
  type InstanceBuffer,
  type Scene,
  type SceneLayer,
} from "./scene";

export interface Renderer {
  /**
   * False when the membrane wasn't asked for, or the browser cannot render to half-float textures,
   * which it needs.
   */
  readonly organicSupported: boolean;
  /** Largest texture side the GPU allows, capped at 4096. */
  readonly maxTextureSize: number;
  /** Called after a lost WebGL context comes back, so the caller can draw again. */
  onRestored: (() => void) | null;
  setLabelAtlas(source: TexImageSource): void;
  render(scene: Scene): void;
  destroy(): void;
}

/** [attribute location, float count, float offset] */
type Attr = [number, number, number];

interface Pass {
  program: WebGLProgram;
  vao: WebGLVertexArrayObject;
  instances: WebGLBuffer;
  u: Record<string, WebGLUniformLocation | null>;
}

/** The organic membrane: the field pass, its half-float target, and the composite that shades it. */
interface Membrane {
  field: Pass;
  fbo: WebGLFramebuffer;
  texture: WebGLTexture;
  composite: { program: WebGLProgram; vao: WebGLVertexArrayObject; u: Pass["u"] };
}

interface Resources {
  buffers: WebGLBuffer[];
  membrane: Membrane | null;
  line: Pass;
  arrow: Pass;
  node: Pass;
  label: Pass;
  atlas: WebGLTexture;
}

const VIEW_UNIFORMS = ["u_size"];

function compile(gl: WebGL2RenderingContext, vsSource: string, fsSource: string): WebGLProgram {
  const program = gl.createProgram();
  if (!program) throw new Error("could not create a WebGL program");
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vsSource],
    [gl.FRAGMENT_SHADER, fsSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("could not create a WebGL shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      throw new Error("shader failed to compile: " + gl.getShaderInfoLog(shader));
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error("shader failed to link: " + gl.getProgramInfoLog(program));
  }
  return program;
}

function uniforms(gl: WebGL2RenderingContext, program: WebGLProgram, names: string[]) {
  const out: Pass["u"] = {};
  for (const name of names) out[name] = gl.getUniformLocation(program, name);
  return out;
}

function setupResources(
  gl: WebGL2RenderingContext,
  pixelWidth: number,
  pixelHeight: number,
  organic: boolean,
): Resources {
  const buffers: WebGLBuffer[] = [];
  function staticBuffer(data: number[]) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    buffers.push(buf);
    return buf;
  }
  // Triangle strips: corners from -1 to 1, and from 0 to 1.
  const centredQuad = staticBuffer([-1, -1, 1, -1, -1, 1, 1, 1]);
  const unitQuad = staticBuffer([0, 0, 1, 0, 0, 1, 1, 1]);
  const dart = staticBuffer([0, 0, -4, -2, -3, 0, 0, 0, -3, 0, -4, 2]);

  function pass(
    vs: string,
    fs: string,
    shape: WebGLBuffer,
    stride: number,
    attrs: Attr[],
    names: string[],
  ): Pass {
    const program = compile(gl, vs, fs);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, shape);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const instances = gl.createBuffer();
    buffers.push(instances);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    for (const [loc, size, offset] of attrs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.bindVertexArray(null);
    return { program, vao, instances, u: uniforms(gl, program, [...VIEW_UNIFORMS, ...names]) };
  }

  const line = pass(
    LINE_VS,
    LINE_FS,
    centredQuad,
    LINE_STRIDE,
    [
      [1, 4, 0],
      [2, 4, 4],
    ],
    ["u_halfWidth", "u_aa"],
  );
  const arrow = pass(
    ARROW_VS,
    ARROW_FS,
    dart,
    ARROW_STRIDE,
    [
      [1, 4, 0],
      [2, 1, 4],
      [3, 4, 5],
    ],
    [],
  );
  const node = pass(
    NODE_VS,
    NODE_FS,
    centredQuad,
    NODE_STRIDE,
    [
      [1, 4, 0],
      [2, 3, 4],
      [3, 3, 7],
      [4, 2, 10],
    ],
    ["u_aa"],
  );
  const label = pass(
    LABEL_VS,
    LABEL_FS,
    unitQuad,
    LABEL_STRIDE,
    [
      [1, 4, 0],
      [2, 4, 4],
      [3, 1, 8],
    ],
    ["u_atlas", "u_color", "u_clip"],
  );

  const atlas = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, atlas);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  // The membrane needs a half-float render target. Without one, links fall back to lines. Its
  // canvas-sized target is skipped altogether when the graph isn't organic.
  let membrane: Membrane | null = null;
  if (organic && gl.getExtension("EXT_color_buffer_float")) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, pixelWidth, pixelHeight);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (complete) {
      const field = pass(
        FIELD_VS,
        FIELD_FS,
        centredQuad,
        FIELD_STRIDE,
        [
          [1, 1, 0],
          [2, 4, 1],
          [3, 2, 5],
          [4, 3, 7],
          [5, 2, 10],
        ],
        ["u_pad", "u_blend", "u_edge"],
      );
      const program = compile(gl, FULLSCREEN_VS, COMPOSITE_FS);
      const composite = {
        program,
        vao: gl.createVertexArray(),
        u: uniforms(gl, program, ["u_field", "u_blend", "u_dpr", "u_glow"]),
      };
      membrane = { field, fbo, texture, composite };
    } else {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(texture);
    }
  }

  return { buffers, membrane, line, arrow, node, label, atlas };
}

function deleteResources(gl: WebGL2RenderingContext, r: Resources) {
  for (const b of r.buffers) gl.deleteBuffer(b);
  const m = r.membrane;
  for (const p of [r.line, r.arrow, r.node, r.label, ...(m ? [m.field, m.composite] : [])]) {
    gl.deleteProgram(p.program);
    gl.deleteVertexArray(p.vao);
  }
  if (m) {
    gl.deleteFramebuffer(m.fbo);
    gl.deleteTexture(m.texture);
  }
  gl.deleteTexture(r.atlas);
}

/**
 * Sizes `canvas` to `width` x `height` CSS pixels at `dpr` and sets up every pass, the membrane's
 * only if `organic`. Returns null when the browser has no WebGL2.
 */
export function createRenderer(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
  organic = true,
): Renderer | null {
  const pixelWidth = Math.max(1, Math.round(width * dpr));
  const pixelHeight = Math.max(1, Math.round(height * dpr));
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  const context = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    depth: false,
    stencil: false,
  });
  if (!context) return null;
  const gl: WebGL2RenderingContext = context;

  let res: Resources | null = setupResources(gl, pixelWidth, pixelHeight, organic);
  let atlasSource: TexImageSource | null = null;
  let destroyed = false;

  function uploadAtlas() {
    if (!res || !atlasSource) return;
    gl.bindTexture(gl.TEXTURE_2D, res.atlas);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasSource);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function onLost(e: Event) {
    // Without preventDefault the browser never restores the context.
    e.preventDefault();
    res = null;
  }
  function onRestored() {
    if (destroyed) return;
    try {
      res = setupResources(gl, pixelWidth, pixelHeight, organic);
      uploadAtlas();
      renderer.onRestored?.();
    } catch (err) {
      console.error("[Graph] Could not restore WebGL:", err);
    }
  }
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  function upload(p: Pass, buf: InstanceBuffer) {
    gl.bindBuffer(gl.ARRAY_BUFFER, p.instances);
    gl.bufferData(gl.ARRAY_BUFFER, buf.view(), gl.DYNAMIC_DRAW);
  }

  function useView(p: Pass) {
    gl.useProgram(p.program);
    gl.uniform2f(p.u["u_size"] ?? null, width, height);
  }

  const renderer: Renderer = {
    get organicSupported() {
      return !!res?.membrane;
    },
    maxTextureSize: Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) as number),
    onRestored: null,
    setLabelAtlas(source) {
      atlasSource = source;
      uploadAtlas();
    },
    render(scene) {
      if (destroyed || !res || gl.isContextLost()) return;
      const r = res;
      // CSS pixels per device pixel, for antialiasing.
      const aa = 1 / dpr;
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);

      const m = scene.membrane;
      const blend = Math.max(m?.blend ?? 0, 1e-3);

      // The field is summed in its own target, then shaded onto the canvas.
      function drawMembrane(membrane: Membrane, field: InstanceBuffer, glow: number) {
        if (!m) return;
        gl.bindFramebuffer(gl.FRAMEBUFFER, membrane.fbo);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const p = membrane.field;
        upload(p, field);
        useView(p);
        // Cover the whole falloff plus a couple of pixels for antialiasing.
        gl.uniform1f(p.u["u_pad"] ?? null, FIELD_CUTOFF * blend + 2);
        gl.uniform1f(p.u["u_blend"] ?? null, blend);
        gl.uniform1f(p.u["u_edge"] ?? null, m.edgeWidth);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, field.count);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        const c = membrane.composite;
        gl.useProgram(c.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, membrane.texture);
        gl.uniform1i(c.u["u_field"] ?? null, 0);
        gl.uniform1f(c.u["u_blend"] ?? null, blend);
        gl.uniform1f(c.u["u_dpr"] ?? null, dpr);
        gl.uniform1f(c.u["u_glow"] ?? null, glow);
        gl.bindVertexArray(c.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      // Each layer is drawn whole before the next, so nothing in the background ends up on top of
      // the highlight.
      function drawLayer(layer: SceneLayer) {
        if (layer.field.count > 0 && r.membrane) {
          drawMembrane(r.membrane, layer.field, layer.glow);
        }
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        if (layer.lines.count > 0) {
          const p = r.line;
          upload(p, layer.lines);
          useView(p);
          gl.uniform1f(p.u["u_halfWidth"] ?? null, scene.lineHalfWidth);
          gl.uniform1f(p.u["u_aa"] ?? null, aa);
          gl.bindVertexArray(p.vao);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, layer.lines.count);
        }

        if (layer.arrows.count > 0) {
          const p = r.arrow;
          upload(p, layer.arrows);
          useView(p);
          gl.bindVertexArray(p.vao);
          gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, layer.arrows.count);
        }

        if (layer.nodes.count > 0) {
          const p = r.node;
          upload(p, layer.nodes);
          useView(p);
          gl.uniform1f(p.u["u_aa"] ?? null, aa);
          gl.bindVertexArray(p.vao);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, layer.nodes.count);
        }
      }

      for (const layer of scene.layers) drawLayer(layer);

      if (scene.labels.count > 0 && atlasSource) {
        const p = r.label;
        upload(p, scene.labels);
        useView(p);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, r.atlas);
        gl.uniform1i(p.u["u_atlas"] ?? null, 0);
        const c = scene.labelColor;
        gl.uniform3f(p.u["u_color"] ?? null, c[0], c[1], c[2]);
        const clip = scene.labelClip;
        gl.uniform4f(p.u["u_clip"] ?? null, clip[0], clip[1], clip[2], labelClipFeather(clip[2]));
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.labels.count);
      }

      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      if (res && !gl.isContextLost()) deleteResources(gl, res);
      res = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };

  return renderer;
}
