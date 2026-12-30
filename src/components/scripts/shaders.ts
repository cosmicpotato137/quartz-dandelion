// GLSL ES 3.00 shaders for every render pass. Attribute locations match the record layouts in
// scene.ts; output colours are premultiplied by alpha.

// Every pass maps scene coordinates (CSS pixels) to clip space.
const VIEW = `
uniform vec2 u_size;   // canvas size in CSS pixels
vec4 toClip(vec2 px) {
  vec2 clip = px / u_size * 2.0 - 1.0;
  return vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

// Contributions fade to nothing over the last stretch before this many smoothing distances, where
// exp(-d/k) is already below 0.1%.
export const FIELD_CUTOFF = 7.0;

// Membrane, pass 1: every node is a disc and every link a flared capsule in a 2D signed distance
// field. They are merged with the exponential smooth-minimum
//   smin(d1..dn) = -k * ln( sum_i exp(-d_i / k) ),
// which is a sum, so each shape draws a padded quad that adds exp(-d/k) (and its colour weighted by
// it) into a half-float texture. Cost scales with the area shapes cover, not pixels x shapes. Each
// shape's opacity, weighted the same way, goes into a second target, so where shapes meet their
// opacities blend like their colours. Opacity also scales the weight, so a fading shape shrinks
// away too, taking the smooth joins it makes with its neighbours with it.
export const FIELD_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in float a_type;
layout(location = 2) in vec4 a_seg;
layout(location = 3) in vec2 a_radii;
layout(location = 4) in vec3 a_color;
layout(location = 5) in vec2 a_vis;
layout(location = 6) in float a_opacity;
${VIEW}
uniform float u_pad;   // margin around each shape
out vec2 v_world;
flat out float v_type;
flat out vec4 v_seg;
flat out vec2 v_radii;
flat out vec3 v_color;
flat out vec2 v_vis;
flat out float v_opacity;
void main() {
  vec2 a = a_seg.xy;
  vec2 b = a_seg.zw;
  float extent = max(a_radii.x, a_radii.y) + u_pad;
  vec2 dir = b - a;
  float len = length(dir);
  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  // A box around the segment (or around the disc when a == b), padded on every side.
  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;
  gl_Position = toClip(world);
  v_world = world;
  v_type = a_type;
  v_seg = a_seg;
  v_radii = a_radii;
  v_color = a_color;
  v_vis = a_vis;
  v_opacity = a_opacity;
}`;

export const FIELD_FS = `#version 300 es
precision highp float;
in vec2 v_world;
flat in float v_type;
flat in vec4 v_seg;
flat in vec2 v_radii;
flat in vec3 v_color;
flat in vec2 v_vis;
flat in float v_opacity;
uniform float u_blend;  // smoothing distance k, CSS pixels
uniform float u_edge;   // link half-width at its thinnest, CSS pixels
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outOpacity;
void main() {
  vec2 p = v_world;
  float d;
  float vis = v_vis.x;
  if (v_type < 0.5) {
    d = length(p - v_seg.xy) - v_radii.x;
  } else {
    vec2 pa = p - v_seg.xy;
    vec2 ba = v_seg.zw - v_seg.xy;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.
    float flare = pow(abs(2.0 * h - 1.0), 3.0);
    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;
    d = length(pa - ba * h) - r;
    vis = mix(v_vis.x, v_vis.y, h);
  }
  float x = d / u_blend;
  if (x > ${FIELD_CUTOFF.toFixed(1)}) discard;
  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.
  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.
  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${(FIELD_CUTOFF - 2).toFixed(1)}, ${FIELD_CUTOFF.toFixed(1)}, x));
  // Each shape has one solid colour; they only mix where shapes meet.
  outColor = vec4(v_color * w, w);
  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);
}`;

// A single triangle that covers the whole viewport.
export const FULLSCREEN_VS = `#version 300 es
precision highp float;
const vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);
}`;

// Membrane, pass 2: turn the summed field back into a distance, then antialias and shade the edge.
// With cells, also draw the wall between the two nearest cells (see CELL_VS), and shade towards
// it like towards the rim. The field and the cells are found at a lower resolution than the canvas
// (see MEMBRANE_DPR in renderer.ts); this pass runs at the canvas's. The field is a smooth sum of
// exponentials, so it is sampled with linear filtering and the edge is antialiased from the
// interpolated distance. Walls are worked out from the cells' centres and radii, so they stay
// sharp: only which two cells meet is looked up, at the nearest texel.
export function compositeShader(cells: boolean): string {
  return `#version 300 es
precision highp float;
precision highp sampler2D;
precision highp usampler2D;
uniform sampler2D u_field;
uniform sampler2D u_opacity;
uniform vec2 u_canvas;  // canvas size in device pixels
uniform float u_blend;  // CSS pixels
uniform float u_dpr;   // device pixels per CSS pixel
uniform float u_glow;
${
  cells
    ? `${CELL_FETCH}
uniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none
uniform usampler2D u_second;  // next nearest
uniform vec2 u_size;          // canvas size in CSS pixels
uniform float u_wall;         // half the width of a wall, CSS pixels
uniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far
uniform float u_reach;        // CSS pixels past its cells that a wall fades out by`
    : ""
}
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / u_canvas;
  vec4 acc = texture(u_field, uv);
  if (acc.a < 1e-6) {
    outColor = vec4(0.0);
    return;
  }
  float d = -u_blend * log(acc.a);
  vec3 col = acc.rgb / acc.a;
  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);
  // How far inside the edge: of the membrane, and of a cell.
  float inside = -d;
  float film = 0.0;
${
  cells
    ? `  ivec2 texels = textureSize(u_first, 0);
  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);
  uint first = texelFetch(u_first, at, 0).r;
  uint second = texelFetch(u_second, at, 0).r;
  if (first != 0u && second != 0u) {
    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);
    vec4 a = cellAt(first);
    vec4 b = cellAt(second);
    vec2 qa = p - a.xy;
    vec2 qb = p - b.xy;
    float separation = distance(a.xy, b.xy);
    if (separation > 1e-3) {
      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a
      // texel of the wall may be on the far side of it from the cell its texel found nearest, so
      // the distance is taken either side.
      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);
      // Walls fade out away from their cells, before the passes that find them stop.
      float beyond = max(length(qa) - a.z, length(qb) - b.z);
      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);
      inside = min(inside, wall + (1.0 - fade) * 1e3);
      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);
    }
  }
`
    : ""
}  // A slightly darker rim gives the membrane some body; the core keeps the node's own colour.
  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));
${
  cells
    ? `  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.
  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);
`
    : ""
}  // Soft halo just outside the surface, fading with distance.
  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);
  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);
  float alpha = (fill + halo) * opacity;
  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}`;
}

/** Cells per row of the cells' data texture, one RGBA texel each. */
export const CELL_ROW = 2048;

// Cells: each node's blob is a cell, a disc a little bigger than the node, and every point belongs
// to the cell with the smallest power distance |p - c|^2 - r^2. Two neighbouring cells meet along
// a straight wall (where their power distances are equal), so packed nodes divide the membrane into
// polygons, like bubbles in goo. The cells live in a float texture: centre and radius.
const CELL_FETCH = `
uniform sampler2D u_cells;
vec4 cellAt(uint id) {
  int i = int(id) - 1;
  return texelFetch(u_cells, ivec2(i % ${CELL_ROW}, i / ${CELL_ROW}), 0);
}`;

// Cells, passes 1 and 2: each cell draws a quad reaching u_reach past its edge, with its power
// distance as depth, so the depth test leaves the nearest cell's number (1-based) at each pixel.
// The second pass skips the cell the first one found, leaving the next nearest.
export const CELL_VS = `#version 300 es
precision highp float;
precision highp sampler2D;
layout(location = 0) in vec2 a_corner;
${VIEW}
${CELL_FETCH}
uniform float u_reach;
out vec2 v_world;
flat out vec3 v_cell;
flat out uint v_id;
void main() {
  v_id = uint(gl_InstanceID) + 1u;
  vec4 c = cellAt(v_id);
  vec2 world = c.xy + a_corner * (c.z + u_reach);
  gl_Position = toClip(world);
  v_world = world;
  v_cell = c.xyz;
}`;

export const CELL_FS = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_world;
flat in vec3 v_cell;
flat in uint v_id;
uniform usampler2D u_first;  // the first pass's result
uniform float u_skipFirst;   // 1 in the second pass
uniform float u_reach;
uniform float u_depthScale;  // maps power distances into the depth range
layout(location = 0) out uint outId;
void main() {
  vec2 q = v_world - v_cell.xy;
  float d2 = dot(q, q);
  float extent = v_cell.z + u_reach;
  if (d2 > extent * extent) discard;
  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;
  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);
  outId = v_id;
}`;

// Plain links: a quad per segment, with antialiased edges and a constant on-screen width.
export const LINE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_seg;
layout(location = 2) in vec4 a_color;
${VIEW}
uniform float u_halfWidth;  // CSS pixels
uniform float u_aa;         // CSS pixels per device pixel
out float v_across;
flat out float v_halfWidth;
flat out vec4 v_color;
void main() {
  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.
  float hw = max(u_halfWidth, 0.5 * u_aa);
  float extent = hw + u_aa;
  vec2 a = a_seg.xy;
  vec2 b = a_seg.zw;
  vec2 dir = b - a;
  float len = length(dir);
  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;
  gl_Position = toClip(world);
  v_across = a_corner.y * extent;
  v_halfWidth = hw;
  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);
}`;

export const LINE_FS = `#version 300 es
precision highp float;
in float v_across;
flat in float v_halfWidth;
flat in vec4 v_color;
uniform float u_aa;
out vec4 outColor;
void main() {
  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);
  float a = v_color.a * coverage;
  outColor = vec4(v_color.rgb * a, a);
}`;

// Arrowheads: Obsidian's dart, (0,0) (-4,-2) (-3,0) (-4,2), as two triangles per instance.
export const ARROW_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_local;
layout(location = 1) in vec4 a_tipDir;
layout(location = 2) in float a_size;
layout(location = 3) in vec4 a_color;
${VIEW}
flat out vec4 v_color;
void main() {
  vec2 dir = a_tipDir.zw;
  vec2 perp = vec2(-dir.y, dir.x);
  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));
  v_color = a_color;
}`;

export const ARROW_FS = `#version 300 es
precision highp float;
flat in vec4 v_color;
out vec4 outColor;
void main() {
  outColor = vec4(v_color.rgb * v_color.a, v_color.a);
}`;

// Nodes: an SDF disc or diamond with an optional stroke, antialiased in the shader. A node with an
// image has its layer of the image array mapped onto its bounding square, so the image covers the
// disc or diamond, centred on it. It shows inside the stroke over the fill colour, faded towards
// the fill as far as the node is dimmed.
export const NODE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;
layout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind
layout(location = 2) in vec3 a_fill;
layout(location = 3) in vec3 a_stroke;
layout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming
layout(location = 5) in float a_image;  // image layer; -1 without one
${VIEW}
uniform float u_aa;
out vec2 v_local;
flat out vec2 v_shape;  // radius, kind
flat out vec3 v_fill;
flat out vec3 v_stroke;
flat out vec3 v_style;
flat out float v_image;
void main() {
  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;
  v_local = a_corner * extent;
  gl_Position = toClip(a_shape.xy + v_local);
  v_shape = a_shape.zw;
  v_fill = a_fill;
  v_stroke = a_stroke;
  v_style = a_style;
  v_image = a_image;
}`;

export const NODE_FS = `#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 v_local;
flat in vec2 v_shape;
flat in vec3 v_fill;
flat in vec3 v_stroke;
flat in vec3 v_style;
flat in float v_image;
uniform float u_aa;
uniform sampler2DArray u_images;  // one premultiplied image per layer
out vec4 outColor;
void main() {
  vec2 p = v_local;
  float r = v_shape.x;
  float d = v_shape.y < 0.5
    ? length(p) - r
    : (abs(p.x) + abs(p.y) - r) * 0.70710678;
  float hw = 0.5 * v_style.x;
  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);
  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);
  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node's
  // centre is the layer's centre.
  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);
  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));
  if (outer <= 0.0) discard;
  vec3 fill = v_fill;
  if (v_image >= 0.0) {
    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);
  }
  vec3 col = fill * inner + v_stroke * (outer - inner);
  outColor = vec4(col, outer) * v_style.y;
}`;

// Labels: textured quads from the text atlas, tinted with the theme colour, each on a rounded box
// in the background colour (when it is drawn: see `u_bg`).
export const LABEL_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_corner;  // 0..1
layout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)
layout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1
layout(location = 3) in float a_alpha;
layout(location = 4) in float a_scale;
uniform vec3 u_bgPad;  // background padding across, up and down, corner radius (CSS px at scale 1)
uniform vec4 u_bg;     // background colour, opacity
${VIEW}
out vec2 v_uv;
out vec2 v_pos;
out vec2 v_local;
flat out vec4 v_uvRect;
flat out vec4 v_box;
flat out float v_scale;
flat out float v_alpha;
void main() {
  // Without a background the quad is just the text's; with one it reaches past it by the padding.
  vec2 pad = u_bg.a > 0.0 ? u_bgPad.xy * a_scale : vec2(0.0);
  v_local = -pad + a_corner * (a_rect.zw + 2.0 * pad);
  v_pos = a_rect.xy + v_local;
  gl_Position = toClip(v_pos);
  v_uv = mix(a_uv.xy, a_uv.zw, v_local / max(a_rect.zw, vec2(1e-3)));
  v_uvRect = a_uv;
  v_box = vec4(a_rect.zw, pad);
  v_scale = a_scale;
  v_alpha = a_alpha;
}`;

export const LABEL_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec2 v_pos;
in vec2 v_local;
flat in vec4 v_uvRect;
flat in vec4 v_box;   // text width, height, padding across, up and down (CSS pixels)
flat in float v_scale;
flat in float v_alpha;
uniform sampler2D u_atlas;
uniform vec3 u_color;
uniform vec4 u_bg;
uniform vec3 u_bgPad;
uniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing
out vec4 outColor;
void main() {
  // Sampled before any branch, so mipmapping sees every pixel of the quad; nothing is taken from
  // outside the label's own text, where the atlas holds other labels.
  float t = texture(u_atlas, clamp(v_uv, v_uvRect.xy, v_uvRect.zw)).a;
  vec2 size = v_box.xy;
  vec2 inside = step(vec2(0.0), v_local) * step(v_local, size);
  t *= inside.x * inside.y;
  float b = 0.0;
  if (u_bg.a > 0.0) {
    // A rounded box round the text, its edge smoothed over a pixel.
    vec2 box = size * 0.5 + v_box.zw;
    float r = min(u_bgPad.z * v_scale, min(box.x, box.y));
    vec2 q = abs(v_local - size * 0.5) - box + r;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    b = u_bg.a * clamp(0.5 - d / max(fwidth(d), 1e-3), 0.0, 1.0);
  }
  // A negative alpha marks a label the clip doesn't cut off (a pinned one).
  float a = abs(v_alpha);
  if (u_clip.z > 0.0 && v_alpha > 0.0) {
    // No text past the label radius: fade out over the feather band just inside it.
    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));
  }
  // The text over its background, premultiplied.
  vec4 col = vec4(u_color * t + u_bg.rgb * b * (1.0 - t), t + b * (1.0 - t)) * a;
  if (col.a <= 0.0) discard;
  outColor = col;
}`;
