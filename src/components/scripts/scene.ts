// Stage 1c: each frame, turn the lens-projected nodes into flat instance buffers, one per render
// pass in each of two depth layers (the background, then the hover highlight). Everything here is
// plain data in screen pixels, so the WebGL renderer only uploads and draws. Effect sizes (membrane
// smoothing, glow, link width, arrows) are fixed in pixels, so they look the same wherever the lens
// makes nodes bigger or smaller.

import { mixRgb, type RGB } from "./color";
import { distanceOutside, labelRange, project, visibility, type Lens } from "./lens";
import { clamp, smoothstep } from "./math";
import { textAlpha } from "./obsidian";

/** A growable Float32Array of fixed-size instance records. */
export class InstanceBuffer {
  data: Float32Array;
  count = 0;

  constructor(
    readonly stride: number,
    initialCapacity = 64,
  ) {
    this.data = new Float32Array(stride * initialCapacity);
  }

  reset() {
    this.count = 0;
  }

  /** Reserves one record and returns its offset. Read `data` after calling: it may be replaced. */
  alloc(): number {
    const offset = this.count * this.stride;
    if (offset + this.stride > this.data.length) {
      const grown = new Float32Array(this.data.length * 2);
      grown.set(this.data);
      this.data = grown;
    }
    this.count++;
    return offset;
  }

  view(): Float32Array {
    return this.data.subarray(0, this.count * this.stride);
  }
}

// Record layouts, which the renderer's vertex attributes mirror. All positions are CSS pixels.
/** type, p0 (2), p1 (2), radii (2), colour (3), visibility at p0 and p1 (2). */
export const FIELD_STRIDE = 12;
/** p0 (2), p1 (2), rgba (4). */
export const LINE_STRIDE = 8;
/** tip (2), unit direction (2), size, rgba (4). */
export const ARROW_STRIDE = 9;
/** centre (2), radius, shape, fill (3), stroke (3), stroke width, alpha. */
export const NODE_STRIDE = 12;
/** top-left (2), size (2), uv rect (4), alpha. */
export const LABEL_STRIDE = 9;

export const SHAPE_DISC = 0;
export const SHAPE_DIAMOND = 1;

/** Anything this faint or fainter is left out of the frame. */
const HIDDEN = 0.001;

/**
 * How far dimmed nodes and links are faded towards the background. They are drawn in that solid,
 * faded colour rather than translucent, so where they overlap nothing shows through.
 */
export const DIM_FADE = 0.8;

/** Membrane smoothing distance at organicBlend 1, in CSS pixels. */
export const BASE_BLEND_PX = 5;

/** Where a label sits in the text atlas, and its size in CSS pixels at scale 1. */
export interface LabelRect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  w: number;
  h: number;
}

/** A laid-out node: world position from the physics, and its radius at scale 1. */
export interface PositionedNode {
  id: string;
  x?: number;
  y?: number;
  radius: number;
}

/** Where the lens put a node this frame. */
export interface ScreenPosition {
  x: number;
  y: number;
  /** Lens scale at the node: its radius and label are multiplied by this. */
  scale: number;
  /** 1 when fully shown, falling to 0 as the node shrinks away near the rim. */
  visibility: number;
  /** Label opacity from the node's distance to the lens centre: 1 nearby, 0 out of range. */
  labelRange: number;
}

export interface RenderNode {
  sim: PositionedNode;
  screen: ScreenPosition;
  shape: number;
  fill: RGB;
  /** Also the node's colour in the organic membrane. */
  stroke: RGB;
  /** Stroke width as a fraction of the radius; 0 for a solid node. */
  strokeFactor: number;
  label: LabelRect | null;
  /** True for the hovered node and its neighbours. */
  active: boolean;
  /**
   * How far the node is drawn highlighted, 0 to 1, trailing `active` as `stepHighlight` fades it
   * in and out. Left out, it follows `active` at once.
   */
  highlight?: number;
}

export interface RenderLink {
  source: RenderNode;
  target: RenderNode;
  /** False for the second link of a pair that point at each other; it only gets an arrow. */
  drawLine: boolean;
  active: boolean;
  /** As for `RenderNode`. */
  highlight?: number;
}

export interface SceneOptions {
  /** Draw links as the organic membrane rather than lines. */
  organic: boolean;
  organicBlend: number;
  organicGlow: number;
  linkThickness: number;
  arrows: boolean;
  textFadeThreshold: number;
  focusOnHover: boolean;
}

export interface ScenePalette {
  gray: RGB;
  lightgray: RGB;
  light: RGB;
  dark: RGB;
}

/** Maps world coordinates into the layout space the lens works in: u = world * k + (x, y). */
export interface Fit {
  k: number;
  x: number;
  y: number;
}

/**
 * Everything drawn at one depth. The renderer draws a layer whole, membrane (or lines), arrows and
 * then nodes, before it starts the next.
 */
export interface SceneLayer {
  /** Opacity of the soft halo around this layer's membrane. */
  glow: number;
  field: InstanceBuffer;
  lines: InstanceBuffer;
  arrows: InstanceBuffer;
  nodes: InstanceBuffer;
}

/** Index into `Scene.layers`. */
export const BACKGROUND = 0;
export const HIGHLIGHT = 1;

export interface Scene {
  /** Membrane settings, shared by both layers; null draws links as plain lines. */
  membrane: { blend: number; edgeWidth: number } | null;
  /** Half the width of plain lines, in CSS pixels. */
  lineHalfWidth: number;
  labelColor: RGB;
  /**
   * Circle (centre x, centre y, radius, in CSS pixels) outside which the renderer cuts label text
   * off, pixel by pixel; a radius of 0 cuts nothing.
   */
  labelClip: [number, number, number];
  /**
   * Back to front: `BACKGROUND` holds everything that isn't highlighted, and `HIGHLIGHT` the hovered
   * node, its links and its neighbours. Each has its own membrane, so a background link never melts
   * into a highlighted one, and nothing in the background can be drawn over the highlight.
   */
  layers: [SceneLayer, SceneLayer];
  /** Drawn last, over both layers. */
  labels: InstanceBuffer;
}

function createLayer(): SceneLayer {
  return {
    glow: 0,
    field: new InstanceBuffer(FIELD_STRIDE),
    lines: new InstanceBuffer(LINE_STRIDE),
    arrows: new InstanceBuffer(ARROW_STRIDE),
    nodes: new InstanceBuffer(NODE_STRIDE),
  };
}

export function createScene(): Scene {
  return {
    membrane: null,
    lineHalfWidth: 0,
    labelColor: [0, 0, 0],
    labelClip: [0, 0, 0],
    layers: [createLayer(), createLayer()],
    labels: new InstanceBuffer(LABEL_STRIDE),
  };
}

/**
 * How big nodes are drawn for a layout scaled by `k` to fit the canvas. Like Obsidian, nodes shrink
 * more slowly than the layout, so a big graph squeezed into a small canvas stays readable without
 * its nodes piling on top of one another.
 */
export function layoutNodeScale(k: number): number {
  return Math.sqrt(Math.min(k, 2));
}

/** How the lens hides nodes and labels; see `visibility` and `labelRange` in lens.ts. */
export interface LensEffect {
  /** Nodes shrunk below this fraction of their plain size fade out. 0 never hides them. */
  hideScale: number;
  /** No label is drawn beyond this many pixels from the lens centre. 0 shows them all. */
  labelRadius: number;
}

export const NO_LENS_EFFECT: LensEffect = { hideScale: 0, labelRadius: 0 };

/** Runs every node through the fit and the lens, filling in its `screen` position. */
export function projectNodes(
  nodes: RenderNode[],
  fit: Fit,
  lens: Lens,
  effect: LensEffect = NO_LENS_EFFECT,
) {
  const base = layoutNodeScale(fit.k);
  for (const n of nodes) {
    const s = n.screen;
    project(lens, (n.sim.x ?? 0) * fit.k + fit.x, (n.sim.y ?? 0) * fit.k + fit.y, s);
    s.visibility = visibility(s.scale, effect.hideScale);
    s.scale *= base;
    s.labelRange = labelRange(Math.hypot(s.x - lens.cx, s.y - lens.cy), effect.labelRadius);
  }
}

/**
 * Labels grow with their node up to its plain size, then more slowly (with the square root), so
 * text under a strong lens stays readable instead of filling the canvas.
 */
export function labelScale(scale: number): number {
  return scale <= 1 ? scale : Math.sqrt(scale);
}

/**
 * How strongly each node near screen point (x, y) pulls its links in: 1 with the point on the
 * node, easing smoothly down to 0 at `radius` pixels beyond its edge. Reads `screen`, so project
 * the nodes first. Returns `out`, keyed by the IDs of the nodes that pull.
 */
export function pullWeights(
  nodes: RenderNode[],
  x: number,
  y: number,
  radius: number,
  out: Map<string, number> = new Map(),
): Map<string, number> {
  out.clear();
  if (!(radius > 0)) return out;
  for (const n of nodes) {
    if (n.screen.visibility <= HIDDEN) continue;
    const gap = Math.hypot(n.screen.x - x, n.screen.y - y) - n.sim.radius * n.screen.scale;
    if (gap >= radius) continue;
    out.set(n.sim.id, 1 - smoothstep(0, radius, gap));
  }
  return out;
}

/**
 * Marks the hovered node, its links and its neighbours as active. Returns the IDs of the active
 * nodes: a new set, empty when nothing is hovered.
 */
export function applyHover(
  nodes: RenderNode[],
  links: RenderLink[],
  hoveredId: string | null,
): Set<string> {
  const neighbours = new Set<string>();
  for (const link of links) {
    link.active =
      hoveredId !== null && (link.source.sim.id === hoveredId || link.target.sim.id === hoveredId);
    if (link.active) {
      neighbours.add(link.source.sim.id);
      neighbours.add(link.target.sim.id);
    }
  }
  if (hoveredId !== null) neighbours.add(hoveredId);
  for (const node of nodes) node.active = neighbours.has(node.sim.id);
  return neighbours;
}

/**
 * Moves each node's and link's `highlight` towards 1 if it is active and 0 if not, by at most
 * `step` (1 or more jumps straight there). Returns true while any is still on its way.
 */
export function stepHighlight(nodes: RenderNode[], links: RenderLink[], step: number): boolean {
  let moving = false;
  const move = (item: RenderNode | RenderLink) => {
    const target = item.active ? 1 : 0;
    const next = approach(item.highlight ?? 0, target, step);
    item.highlight = next;
    if (next !== target) moving = true;
  };
  for (const node of nodes) move(node);
  for (const link of links) move(link);
  return moving;
}

/** `value` moved towards `target` by at most `step`; any step of 1 or more (or NaN) lands on it. */
export function approach(value: number, target: number, step: number): number {
  if (!(step < 1)) return target;
  return value < target ? Math.min(target, value + step) : Math.max(target, value - step);
}

/** How strongly `item` is drawn highlighted, eased: 0 not at all, 1 fully. */
function highlightOf(item: RenderNode | RenderLink): number {
  return item.highlight === undefined ? (item.active ? 1 : 0) : smoothstep(0, 1, item.highlight);
}

/** Whether screen point (sx, sy) is on visible node `n`, give or take a few pixels of slack. */
function isOver(n: RenderNode, sx: number, sy: number): boolean {
  if (n.screen.visibility < 0.5) return false;
  return Math.hypot(sx - n.screen.x, sy - n.screen.y) < n.sim.radius * n.screen.scale + 4;
}

/**
 * The visible node under screen point (sx, sy), or null. Nodes get a few pixels of slack. While the
 * point is still on `held` (the hovered node), that node wins, even if another one has moved
 * closer, so hover only passes on once the pointer leaves it.
 */
export function hitTest(
  nodes: RenderNode[],
  sx: number,
  sy: number,
  held: RenderNode | null = null,
): RenderNode | null {
  if (held && isOver(held, sx, sy)) return held;
  let closest: RenderNode | null = null;
  let closestDist = Infinity;
  for (const n of nodes) {
    if (!isOver(n, sx, sy)) continue;
    const dist = Math.hypot(sx - n.screen.x, sy - n.screen.y);
    if (dist < closestDist) {
      closest = n;
      closestDist = dist;
    }
  }
  return closest;
}

/** Distance from point (px, py) to the segment from (ax, ay) to (bx, by). */
export function distanceToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 > 0 ? clamp(((px - ax) * dx + (py - ay) * dy) / len2, 0, 1) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/**
 * How far screen point (sx, sy) is from the nearest highlighted (active) link as drawn, straight
 * between its nodes' screen positions, in pixels; Infinity with none. Links whose nodes have both
 * vanished don't count.
 */
export function activeLinkDistance(links: RenderLink[], sx: number, sy: number): number {
  let best = Infinity;
  for (const link of links) {
    if (!link.active) continue;
    const s = link.source.screen;
    const t = link.target.screen;
    if (s.visibility < 0.5 && t.visibility < 0.5) continue;
    best = Math.min(best, distanceToSegment(sx, sy, s.x, s.y, t.x, t.y));
  }
  return best;
}

/**
 * The node that should be hovered with the pointer at screen point (sx, sy), given `held`, the
 * node hovered now. Off every highlighted link, this is just `hitTest`. While the pointer stays
 * within `linkSlack` pixels of a highlighted link (see `activeLinkDistance`), the hover is kept, so the
 * pointer can travel down a link; only another highlighted node (a neighbour reached along the
 * way) takes it over.
 */
export function hoverTarget(
  nodes: RenderNode[],
  links: RenderLink[],
  sx: number,
  sy: number,
  held: RenderNode | null,
  linkSlack: number,
): RenderNode | null {
  if (
    !held ||
    !(linkSlack > 0) ||
    isOver(held, sx, sy) ||
    !(activeLinkDistance(links, sx, sy) <= linkSlack)
  ) {
    return hitTest(nodes, sx, sy, held);
  }
  let closest: RenderNode | null = null;
  let closestDist = Infinity;
  for (const n of nodes) {
    if (!n.active || n === held || !isOver(n, sx, sy)) continue;
    const dist = Math.hypot(sx - n.screen.x, sy - n.screen.y);
    if (dist < closestDist) {
      closest = n;
      closestDist = dist;
    }
  }
  return closest ?? held;
}

export interface SceneInput {
  nodes: RenderNode[];
  links: RenderLink[];
  hoveredId: string | null;
  options: SceneOptions;
  palette: ScenePalette;
  /** When set, labels are kept this far inside a canvas of this size rather than cut off. */
  bounds?: { width: number; height: number; padding: number };
  /** No label text is drawn outside this circle, not even the hovered node's. */
  labelClip?: { x: number; y: number; radius: number } | null;
  /** Multiplies the opacity of every label, the hovered ones too: 0 draws none. Defaults to 1. */
  labelOpacity?: number;
  /**
   * How far the graph is drawn as hovered, 0 to 1: how much the rest of it is dimmed and its
   * labels hidden. Fading it in and out softens a hover starting and ending, while each element's
   * own `highlight` fades it into and out of the hovered neighbourhood. Defaults to 1 while
   * `hoveredId` is set, 0 otherwise.
   */
  hoverAmount?: number;
}

function put3(d: Float32Array, o: number, c: RGB) {
  d[o] = c[0];
  d[o + 1] = c[1];
  d[o + 2] = c[2];
}

export function buildScene(input: SceneInput, scene: Scene = createScene()): Scene {
  const { nodes, links, hoveredId, options: opts, palette } = input;
  const hover = clamp(input.hoverAmount ?? (hoveredId !== null ? 1 : 0), 0, 1);
  const radiusOf = (n: RenderNode) => n.sim.radius * n.screen.scale;
  // Anything highlighted at all, or about to be, is drawn in the highlight layer.
  const layerOf = (item: RenderNode | RenderLink) =>
    scene.layers[item.active || highlightOf(item) > HIDDEN ? HIGHLIGHT : BACKGROUND];

  scene.labelColor = palette.dark;
  const clip = input.labelClip;
  scene.labelClip = clip && clip.radius > 0 ? [clip.x, clip.y, clip.radius] : [0, 0, 0];
  for (const layer of scene.layers) {
    layer.field.reset();
    layer.lines.reset();
    layer.arrows.reset();
    layer.nodes.reset();
  }
  scene.labels.reset();

  // Dimmed nodes and links are faded towards the background colour but stay opaque. Everything is
  // dimmed as far as the hover has faded in, less as far as it is itself highlighted.
  const restDim = DIM_FADE * hover;
  const nodeDim = (n: RenderNode) => (opts.focusOnHover ? restDim * (1 - highlightOf(n)) : 0);
  // Every link is one solid colour: grey when highlighted, light grey otherwise, and fainter still
  // behind a hover.
  const restLinkColor = mixRgb(palette.lightgray, palette.light, restDim);
  const restArrowColor = mixRgb(palette.gray, palette.light, restDim);
  const linkColor = (link: RenderLink) => mixRgb(restLinkColor, palette.gray, highlightOf(link));
  const arrowColor = (link: RenderLink) => mixRgb(restArrowColor, palette.gray, highlightOf(link));

  if (opts.organic) {
    // Each layer's nodes and links merge into its own membrane.
    const shade = (n: RenderNode) => mixRgb(n.stroke, palette.light, nodeDim(n));
    scene.membrane = {
      blend: BASE_BLEND_PX * opts.organicBlend,
      edgeWidth: Math.max(opts.linkThickness, 0.5) / 2,
    };
    // The highlight has no halo, so its edges stay crisp against the background.
    scene.layers[BACKGROUND].glow = opts.organicGlow;
    scene.layers[HIGHLIGHT].glow = 0;
    scene.lineHalfWidth = 0;

    for (const n of nodes) {
      const v = n.screen.visibility;
      if (v <= HIDDEN) continue;
      const field = layerOf(n).field;
      const o = field.alloc();
      const d = field.data;
      const r = radiusOf(n);
      d[o] = 0;
      d[o + 1] = n.screen.x;
      d[o + 2] = n.screen.y;
      d[o + 3] = n.screen.x;
      d[o + 4] = n.screen.y;
      d[o + 5] = r;
      d[o + 6] = r;
      put3(d, o + 7, shade(n));
      d[o + 10] = v;
      d[o + 11] = v;
    }
    for (const link of links) {
      if (!link.drawLine) continue;
      const s = link.source;
      const t = link.target;
      if (s.screen.visibility <= HIDDEN && t.screen.visibility <= HIDDEN) continue;
      const field = layerOf(link).field;
      const o = field.alloc();
      const d = field.data;
      d[o] = 1;
      d[o + 1] = s.screen.x;
      d[o + 2] = s.screen.y;
      d[o + 3] = t.screen.x;
      d[o + 4] = t.screen.y;
      // Where a link flares into its nodes.
      d[o + 5] = radiusOf(s) * 0.55;
      d[o + 6] = radiusOf(t) * 0.55;
      put3(d, o + 7, linkColor(link));
      // A link fades out along its length towards a node that is shrinking away.
      d[o + 10] = s.screen.visibility;
      d[o + 11] = t.screen.visibility;
    }
  } else {
    scene.membrane = null;
    scene.lineHalfWidth = opts.linkThickness / 2;
    if (opts.linkThickness > 0) {
      for (const link of links) {
        if (!link.drawLine) continue;
        const v = Math.min(link.source.screen.visibility, link.target.screen.visibility);
        if (v <= HIDDEN) continue;
        const lines = layerOf(link).lines;
        const o = lines.alloc();
        const d = lines.data;
        d[o] = link.source.screen.x;
        d[o + 1] = link.source.screen.y;
        d[o + 2] = link.target.screen.x;
        d[o + 3] = link.target.screen.y;
        put3(d, o + 4, linkColor(link));
        d[o + 7] = v;
      }
    }
  }

  if (opts.arrows) {
    const size = 2 * Math.sqrt(opts.linkThickness);
    for (const link of links) {
      const s = link.source.screen;
      const t = link.target.screen;
      const v = Math.min(s.visibility, t.visibility);
      if (v <= HIDDEN) continue;
      const dx = t.x - s.x;
      const dy = t.y - s.y;
      const dist = Math.hypot(dx, dy);
      const tipOffset = radiusOf(link.target) + 1;
      if (!(dist > tipOffset + 4 * size)) continue;
      // Obsidian's arrowhead, with its tip on the target's edge.
      const ux = dx / dist;
      const uy = dy / dist;
      const arrows = layerOf(link).arrows;
      const o = arrows.alloc();
      const d = arrows.data;
      d[o] = t.x - ux * tipOffset;
      d[o + 1] = t.y - uy * tipOffset;
      d[o + 2] = ux;
      d[o + 3] = uy;
      d[o + 4] = size;
      put3(d, o + 5, arrowColor(link));
      d[o + 8] = v;
    }
  }

  // The hovered node goes last, so none of its neighbours is drawn over it.
  let hovered: RenderNode | null = null;
  for (const n of nodes) {
    if (n.sim.id === hoveredId) hovered = n;
    else pushNode(layerOf(n).nodes, n, nodeDim(n), palette.light);
  }
  if (hovered) pushNode(layerOf(hovered).nodes, hovered, nodeDim(hovered), palette.light);

  const labelOpacity = clamp(input.labelOpacity ?? 1, 0, 1);
  if (labelOpacity <= HIDDEN) return scene;

  let hoveredNode: RenderNode | null = null;
  for (const n of nodes) {
    if (n.sim.id === hoveredId) {
      hoveredNode = n;
      continue;
    }
    pushNodeLabel(scene, n, opts, hover, labelOpacity, input.bounds);
  }
  // The hovered label goes last, on top.
  if (hoveredNode) pushNodeLabel(scene, hoveredNode, opts, hover, labelOpacity, input.bounds);

  return scene;
}

/** Adds node `n`, its colours faded `dim` of the way to `bg`; vanished nodes are left out. */
function pushNode(buf: InstanceBuffer, n: RenderNode, dim: number, bg: RGB) {
  const v = n.screen.visibility;
  if (v <= HIDDEN) return;
  const r = n.sim.radius * n.screen.scale;
  const o = buf.alloc();
  const d = buf.data;
  d[o] = n.screen.x;
  d[o + 1] = n.screen.y;
  d[o + 2] = r;
  d[o + 3] = n.shape;
  put3(d, o + 4, dim > 0 ? mixRgb(n.fill, bg, dim) : n.fill);
  put3(d, o + 7, dim > 0 ? mixRgb(n.stroke, bg, dim) : n.stroke);
  d[o + 10] = r * n.strokeFactor;
  d[o + 11] = v;
}

/**
 * Node `n`'s label, crossfaded by how far it is highlighted between its plain look and its look
 * in a hovered neighbourhood. Plain, it fades in as the lens makes its node bigger and out away
 * from the lens centre, and out altogether as far as the graph is hovered (`hover`). Highlighted,
 * it is at least its plain size and faded only by the label radius, whatever the lens is doing.
 * Either way it is faded by `opacity`.
 */
function pushNodeLabel(
  scene: Scene,
  n: RenderNode,
  opts: SceneOptions,
  hover: number,
  opacity: number,
  bounds: SceneInput["bounds"],
) {
  const lit = highlightOf(n);
  const plainScale = labelScale(n.screen.scale);
  const plainAlpha =
    lit < 1 && hover < 1
      ? textAlpha(n.screen.scale, opts.textFadeThreshold) * n.screen.visibility * (1 - hover)
      : 0;
  const alpha = n.screen.labelRange * opacity * (plainAlpha + (1 - plainAlpha) * lit);
  if (alpha <= HIDDEN) return;
  const scale = lit > 0 ? plainScale + (Math.max(plainScale, 1) - plainScale) * lit : plainScale;
  pushLabel(scene, n, scale, alpha, bounds);
}

function pushLabel(
  scene: Scene,
  n: RenderNode,
  scale: number,
  alpha: number,
  bounds: SceneInput["bounds"],
) {
  const rect = n.label;
  if (!rect || rect.w <= 0) return;
  const w = rect.w * scale;
  const h = rect.h * scale;
  const r = n.sim.radius * n.screen.scale;
  // Centred under the node.
  let x = n.screen.x - w / 2;
  let y = n.screen.y + r + 5 * scale;
  if (bounds) {
    // Slide labels back inside the canvas, and put them above a node near the bottom edge.
    const pad = bounds.padding;
    x = clamp(x, pad, Math.max(pad, bounds.width - pad - w));
    if (y + h > bounds.height - pad) y = n.screen.y - r - 5 * scale - h;
    y = Math.max(y, pad);
  }
  // Skip a label placed wholly outside the clip circle: the renderer would cut all of it off.
  const [cx, cy, cr] = scene.labelClip;
  if (cr > 0 && distanceOutside(cx, cy, x, y, x + w, y + h) >= cr) return;
  const o = scene.labels.alloc();
  const d = scene.labels.data;
  d[o] = x;
  d[o + 1] = y;
  d[o + 2] = w;
  d[o + 3] = h;
  d[o + 4] = rect.u0;
  d[o + 5] = rect.v0;
  d[o + 6] = rect.u1;
  d[o + 7] = rect.v1;
  d[o + 8] = alpha;
}
