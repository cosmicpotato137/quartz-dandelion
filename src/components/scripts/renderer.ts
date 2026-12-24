// Stage 2: draw a Scene into one WebGL2 canvas. Back to front, for each layer (a neighbourhood whose
// hover is fading out, the background, then the hover highlight): membrane (field accumulation;
// with cells, the nearest and next nearest cell; then composite) or plain lines, arrows, nodes.
// Then labels, over everything.

import {
  ARROW_FS,
  ARROW_VS,
  CELL_FS,
  CELL_ROW,
  CELL_VS,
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
  compositeShader,
} from "./shaders";
import { labelClipFeather } from "./lens";
import {
  ARROW_STRIDE,
  CELL_STRIDE,
  CELL_WALL_REACH,
  FIELD_STRIDE,
  LABEL_STRIDE,
  LINE_STRIDE,
  NODE_STRIDE,
  type InstanceBuffer,
  type OrganicStyle,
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
  /** Most node images the GPU can hold (layers in a texture array), capped at 1024. */
  readonly maxImageLayers: number;
  /** Called after a lost WebGL context comes back, so the caller can draw again. */
  onRestored: (() => void) | null;
  setLabelAtlas(source: TexImageSource): void;
  /**
   * The node images (see images.ts), all `size` pixels square: layer i of the image array, which
   * nodes' `imageLayer` points into, is `layers[i]`, or blank while it is null. Only layers that
   * changed since the last call are uploaded.
   */
  setImages(size: number, layers: readonly (TexImageSource | null)[]): void;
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

/** A program drawn without instance data. */
interface Program {
  program: WebGLProgram;
  vao: WebGLVertexArrayObject;
  u: Pass["u"];
}

/**
 * Walls between cells: the cell program, drawn twice into integer targets that share one depth
 * buffer (the nearest cell at each pixel, then the next nearest). Each layer has its own texture of
 * cells, which both passes and the composite read.
 */
interface Cells {
  pass: Program;
  ids: [WebGLTexture, WebGLTexture];
  fbos: [WebGLFramebuffer, WebGLFramebuffer];
  depth: WebGLRenderbuffer;
  data: ({ texture: WebGLTexture; rows: number } | undefined)[];
}

/**
 * The organic membrane: the field pass, its half-float targets (the field and colour, and the
 * opacity), the composite that shades it, and the walls between cells when asked for.
 */
interface Membrane {
  field: Pass;
  fbo: WebGLFramebuffer;
  texture: WebGLTexture;
  opacity: WebGLTexture;
  composite: Program;
  cells: Cells | null;
}

const NO_CELL = new Uint32Array(4);
const FAR = new Float32Array([1]);

interface Resources {
  buffers: WebGLBuffer[];
  membrane: Membrane | null;
  line: Pass;
  arrow: Pass;
  node: Pass;
  label: Pass;
  atlas: WebGLTexture;
  images: WebGLTexture;
}

// The node pass samples node images from this texture unit, which nothing else uses.
const IMAGE_UNIT = 5;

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
  style: OrganicStyle | null,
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

  function program(vs: string, fs: string, names: string[]): Program {
    const p = compile(gl, vs, fs);
    return { program: p, vao: gl.createVertexArray(), u: uniforms(gl, p, names) };
  }
  // Binds `vao` with `shape`'s corners as attribute 0, and leaves it bound.
  function bindShape(vao: WebGLVertexArrayObject, shape: WebGLBuffer) {
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, shape);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  function pass(
    vs: string,
    fs: string,
    shape: WebGLBuffer,
    stride: number,
    attrs: Attr[],
    names: string[],
  ): Pass {
    const p = program(vs, fs, [...VIEW_UNIFORMS, ...names]);
    bindShape(p.vao, shape);
    const instances = gl.createBuffer();
    buffers.push(instances);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    for (const [loc, size, offset] of attrs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.bindVertexArray(null);
    return { ...p, instances };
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
      [4, 3, 10],
      [5, 1, 13],
    ],
    ["u_aa", "u_images"],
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

  // Until images are set, a single blank texel that nodes without images never show.
  const images = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, images);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA, 1, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  // A canvas-sized render target.
  function target(format: number) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, pixelWidth, pixelHeight);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  // Integer targets and a float depth buffer for the walls between cells; null if they won't do.
  function setupCells(): Cells | null {
    const ids: [WebGLTexture, WebGLTexture] = [target(gl.R32UI), target(gl.R32UI)];
    const depth = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT32F, pixelWidth, pixelHeight);
    let complete = true;
    const fbos = ids.map((t) => {
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
      complete &&= gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      return fbo;
    }) as [WebGLFramebuffer, WebGLFramebuffer];
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!complete) {
      for (const fbo of fbos) gl.deleteFramebuffer(fbo);
      for (const t of ids) gl.deleteTexture(t);
      gl.deleteRenderbuffer(depth);
      return null;
    }
    const cellPass = program(CELL_VS, CELL_FS, [
      ...VIEW_UNIFORMS,
      "u_cells",
      "u_first",
      "u_skipFirst",
      "u_reach",
      "u_depthScale",
    ]);
    bindShape(cellPass.vao, centredQuad);
    gl.bindVertexArray(null);
    return { pass: cellPass, ids, fbos, depth, data: [] };
  }

  // The membrane needs a half-float render target. Without one, links fall back to lines. Its
  // canvas-sized targets are skipped altogether when the graph isn't organic.
  let membrane: Membrane | null = null;
  if (style && gl.getExtension("EXT_color_buffer_float")) {
    const texture = target(gl.RGBA16F);
    const opacity = target(gl.R16F);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, opacity, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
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
          [6, 1, 12],
        ],
        ["u_pad", "u_blend", "u_edge"],
      );
      // Without the cells' targets, the membrane is drawn without walls.
      const cells = style === "cells" ? setupCells() : null;
      const names = ["u_field", "u_opacity", "u_blend", "u_dpr", "u_glow"];
      if (cells)
        names.push("u_cells", "u_first", "u_second", "u_size", "u_wall", "u_wallTint", "u_reach");
      const composite = program(FULLSCREEN_VS, compositeShader(!!cells), names);
      membrane = { field, fbo, texture, opacity, composite, cells };
    } else {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(texture);
      gl.deleteTexture(opacity);
    }
  }

  return { buffers, membrane, line, arrow, node, label, atlas, images };
}

function deleteResources(gl: WebGL2RenderingContext, r: Resources) {
  for (const b of r.buffers) gl.deleteBuffer(b);
  const m = r.membrane;
  const programs: Program[] = [r.line, r.arrow, r.node, r.label];
  if (m) programs.push(m.field, m.composite, ...(m.cells ? [m.cells.pass] : []));
  for (const p of programs) {
    gl.deleteProgram(p.program);
    gl.deleteVertexArray(p.vao);
  }
  if (m) {
    gl.deleteFramebuffer(m.fbo);
    gl.deleteTexture(m.texture);
    gl.deleteTexture(m.opacity);
  }
  const c = m?.cells;
  if (c) {
    for (const fbo of c.fbos) gl.deleteFramebuffer(fbo);
    for (const t of c.ids) gl.deleteTexture(t);
    for (const d of c.data) if (d) gl.deleteTexture(d.texture);
    gl.deleteRenderbuffer(c.depth);
  }
  gl.deleteTexture(r.atlas);
  gl.deleteTexture(r.images);
}

/**
 * Sizes `canvas` to `width` x `height` CSS pixels at `dpr` and sets up every pass, and the
 * membrane in `style` (none when null). Returns null when the browser has no WebGL2.
 */
export function createRenderer(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
  style: OrganicStyle | null,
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

  let res: Resources | null = setupResources(gl, pixelWidth, pixelHeight, style);
  let atlasSource: TexImageSource | null = null;
  // The node images, and how much of them the image array holds: its layer size and count, and
  // which source each layer was last uploaded from.
  let imageSize = 0;
  let imageLayers: (TexImageSource | null)[] = [];
  let uploaded: (TexImageSource | null)[] = [];
  let destroyed = false;

  function uploadAtlas() {
    if (!res || !atlasSource) return;
    gl.bindTexture(gl.TEXTURE_2D, res.atlas);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasSource);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    setSampling(gl.TEXTURE_2D);
  }

  // Mipmapped, so drawing smaller stays smooth, and clamped at the edges.
  function setSampling(target: number) {
    gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  // Uploads the image layers that changed since they were last uploaded, premultiplied, and
  // rebuilds the mipmaps. Every layer has its own, so no image bleeds into another when drawn
  // small. The array is reallocated (and every layer uploaded) when its size or count changes.
  function uploadImages() {
    if (!res || imageSize === 0 || imageLayers.length === 0) return;
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, res.images);
    // Blank layers start out transparent; generateMipmap below sizes the smaller levels.
    let changed = uploaded.length !== imageLayers.length;
    if (changed) {
      gl.texImage3D(
        gl.TEXTURE_2D_ARRAY,
        0,
        gl.RGBA,
        imageSize,
        imageSize,
        imageLayers.length,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null,
      );
      uploaded = imageLayers.map(() => null);
    }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    imageLayers.forEach((source, layer) => {
      if (!source || source === uploaded[layer]) return;
      gl.texSubImage3D(
        gl.TEXTURE_2D_ARRAY,
        0,
        0,
        0,
        layer,
        imageSize,
        imageSize,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        source,
      );
      uploaded[layer] = source;
      changed = true;
    });
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (!changed) return;
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    setSampling(gl.TEXTURE_2D_ARRAY);
  }

  function onLost(e: Event) {
    // Without preventDefault the browser never restores the context.
    e.preventDefault();
    res = null;
  }
  function onRestored() {
    if (destroyed) return;
    try {
      res = setupResources(gl, pixelWidth, pixelHeight, style);
      uploaded = [];
      uploadAtlas();
      uploadImages();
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

  function useView(p: Program) {
    gl.useProgram(p.program);
    gl.uniform2f(p.u["u_size"] ?? null, width, height);
  }

  const renderer: Renderer = {
    get organicSupported() {
      return !!res?.membrane;
    },
    maxTextureSize: Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) as number),
    maxImageLayers: Math.min(1024, gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS) as number),
    onRestored: null,
    setLabelAtlas(source) {
      atlasSource = source;
      uploadAtlas();
    },
    setImages(size, layers) {
      if (size !== imageSize) uploaded = [];
      imageSize = size;
      imageLayers = layers.slice();
      uploadImages();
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

      // Layer `index`'s cells, uploaded into its own texture (grown as needed), so a later layer's
      // upload never waits on an earlier layer's draws.
      function cellTexture(cells: Cells, index: number, buf: InstanceBuffer) {
        const rows = Math.max(1, Math.ceil(buf.count / CELL_ROW));
        let slot = cells.data[index];
        if (!slot || slot.rows < rows) {
          if (slot) gl.deleteTexture(slot.texture);
          slot = { texture: gl.createTexture(), rows: Math.max(rows, 2 * (slot?.rows ?? 0)) };
          cells.data[index] = slot;
          gl.bindTexture(gl.TEXTURE_2D, slot.texture);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA32F,
            CELL_ROW,
            slot.rows,
            0,
            gl.RGBA,
            gl.FLOAT,
            null,
          );
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        }
        gl.bindTexture(gl.TEXTURE_2D, slot.texture);
        // Whole rows, then what is left over.
        const full = Math.floor(buf.count / CELL_ROW);
        const rest = buf.count - full * CELL_ROW;
        if (full > 0) {
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, CELL_ROW, full, gl.RGBA, gl.FLOAT, buf.data, 0);
        }
        if (rest > 0) {
          const offset = full * CELL_ROW * CELL_STRIDE;
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, full, rest, 1, gl.RGBA, gl.FLOAT, buf.data, offset);
        }
        return slot.texture;
      }

      // Leaves each pixel's nearest cell, then its next nearest, in the cells' two targets. Each
      // cell is a quad with its power distance as depth; the second pass skips the first's cell.
      // Returns the layer's cell texture.
      function findCells(cells: Cells, layer: SceneLayer, index: number) {
        const data = cellTexture(cells, index, layer.cells);
        const p = cells.pass;
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LESS);
        useView(p);
        gl.uniform1i(p.u["u_cells"] ?? null, 2);
        gl.uniform1i(p.u["u_first"] ?? null, 3);
        gl.uniform1f(p.u["u_reach"] ?? null, CELL_WALL_REACH);
        // Power distances on the canvas stay well within +-(width + height)^2.
        gl.uniform1f(p.u["u_depthScale"] ?? null, 0.5 / (width + height) ** 2);
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, data);
        gl.bindVertexArray(p.vao);
        for (const k of [0, 1] as const) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, cells.fbos[k]);
          gl.clearBufferuiv(gl.COLOR, 0, NO_CELL);
          gl.clearBufferfv(gl.DEPTH, 0, FAR);
          if (layer.cells.count === 0) continue;
          // The first pass's result, for the second to skip. The first pass is given the other
          // target, so no texture a pass samples is one it draws into.
          gl.activeTexture(gl.TEXTURE3);
          gl.bindTexture(gl.TEXTURE_2D, cells.ids[k === 0 ? 1 : 0]);
          gl.uniform1f(p.u["u_skipFirst"] ?? null, k);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, layer.cells.count);
        }
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        return data;
      }

      // The field is summed in its own target, then shaded onto the canvas.
      function drawMembrane(membrane: Membrane, layer: SceneLayer, index: number) {
        if (!m) return;
        gl.bindFramebuffer(gl.FRAMEBUFFER, membrane.fbo);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const p = membrane.field;
        upload(p, layer.field);
        useView(p);
        // Cover the whole falloff plus a couple of pixels for antialiasing.
        gl.uniform1f(p.u["u_pad"] ?? null, FIELD_CUTOFF * blend + 2);
        gl.uniform1f(p.u["u_blend"] ?? null, blend);
        gl.uniform1f(p.u["u_edge"] ?? null, m.edgeWidth);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindVertexArray(p.vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, layer.field.count);

        const cells = membrane.cells;
        const cellData = cells ? findCells(cells, layer, index) : null;

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        const c = membrane.composite;
        gl.useProgram(c.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, membrane.texture);
        gl.uniform1i(c.u["u_field"] ?? null, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, membrane.opacity);
        gl.uniform1i(c.u["u_opacity"] ?? null, 1);
        gl.uniform1f(c.u["u_blend"] ?? null, blend);
        gl.uniform1f(c.u["u_dpr"] ?? null, dpr);
        gl.uniform1f(c.u["u_glow"] ?? null, layer.glow);
        if (cells && cellData) {
          gl.activeTexture(gl.TEXTURE2);
          gl.bindTexture(gl.TEXTURE_2D, cellData);
          gl.uniform1i(c.u["u_cells"] ?? null, 2);
          gl.activeTexture(gl.TEXTURE3);
          gl.bindTexture(gl.TEXTURE_2D, cells.ids[0]);
          gl.uniform1i(c.u["u_first"] ?? null, 3);
          gl.activeTexture(gl.TEXTURE4);
          gl.bindTexture(gl.TEXTURE_2D, cells.ids[1]);
          gl.uniform1i(c.u["u_second"] ?? null, 4);
          gl.uniform2f(c.u["u_size"] ?? null, width, height);
          gl.uniform1f(c.u["u_wall"] ?? null, m.edgeWidth);
          gl.uniform4f(c.u["u_wallTint"] ?? null, ...m.wall);
          gl.uniform1f(c.u["u_reach"] ?? null, CELL_WALL_REACH);
        }
        gl.bindVertexArray(c.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      // Each layer is drawn whole before the next, so nothing in the background ends up on top of
      // the highlight.
      function drawLayer(layer: SceneLayer, index: number) {
        if (layer.field.count > 0 && r.membrane) drawMembrane(r.membrane, layer, index);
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
          gl.activeTexture(gl.TEXTURE0 + IMAGE_UNIT);
          gl.bindTexture(gl.TEXTURE_2D_ARRAY, r.images);
          gl.uniform1i(p.u["u_images"] ?? null, IMAGE_UNIT);
          gl.bindVertexArray(p.vao);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, layer.nodes.count);
        }
      }

      scene.layers.forEach(drawLayer);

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
