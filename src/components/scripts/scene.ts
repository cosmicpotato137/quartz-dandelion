// Stage 1c: each frame, turn the lens-projected nodes into flat instance buffers, one per render
// pass in each of three depth layers (a neighbourhood whose hover is fading out, the background,
// then the hover highlight). Everything here is
// plain data in screen pixels, so the WebGL renderer only uploads and draws. Effect sizes (membrane
// smoothing, glow, link width, arrows) are fixed in pixels, so they look the same wherever the lens
// makes nodes bigger or smaller.

import { luminance, mixRgb, mixRgbInto, type RGB } from "./color";
import { distanceOutside, labelRange, project, visibility, type Lens } from "./lens";
import { clamp, lerp, smoothstep } from "./math";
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
/** type, p0 (2), p1 (2), radii (2), colour (3), visibility at p0 and p1 (2), opacity. */
export const FIELD_STRIDE = 13;
/** Cells: centre (2), radius, unused. The renderer reads these from a texture, one RGBA texel each. */
export const CELL_STRIDE = 4;
/** p0 (2), p1 (2), rgba (4). */
export const LINE_STRIDE = 8;
/** tip (2), unit direction (2), size, rgba (4). */
export const ARROW_STRIDE = 9;
/**
 * centre (2), radius, shape, fill (3), stroke (3), stroke width, alpha, image dimming, image layer
 * (-1 for a node without an image).
 */
export const NODE_STRIDE = 14;
/**
 * top-left (2), size (2), uv rect (4), alpha (negative: not cut off by the label clip), scale (how
 * much the label is enlarged, which its background's padding grows with).
 */
export const LABEL_STRIDE = 10;

/**
 * A label's background, in CSS pixels at scale 1: how far it reaches past the text across and up
 * and down, and the radius of its corners.
 */
export const LABEL_BACKGROUND_PAD: [number, number, number] = [3, 1, 3];

export const SHAPE_DISC = 0;
export const SHAPE_DIAMOND = 1;

/** Anything this faint or fainter is left out of the frame. */
const HIDDEN = 0.001;

/** A label at least this opaque can be clicked or tapped, as its node can. */
export const LABEL_HIT_ALPHA = 0.3;

/**
 * How far dimmed nodes and links are faded towards the background. They are drawn in that solid,
 * faded colour rather than translucent, so where they overlap nothing shows through.
 */
export const DIM_FADE = 0.8;

/** Membrane smoothing distance at organicBlend 1, in CSS pixels. */
export const BASE_BLEND_PX = 5;

/** How far a cell reaches past its node when cellSize isn't given, in CSS pixels. */
export const DEFAULT_CELL_PX = 10;

/** How far each cell's colour is tinted towards its node's colour. */
export const CELL_TINT = 0.15;

/**
 * Walls between cells, as a colour the membrane is mixed towards and how far: a darker film on a
 * dark theme, and on a light theme the page's own colour, so the walls read as light gaps.
 */
export const DARK_THEME_WALL: [number, number, number, number] = [0, 0, 0, 0.25];
export function wallTint(palette: ScenePalette): [number, number, number, number] {
  return luminance(palette.light) > luminance(palette.dark)
    ? [...palette.light, 1]
    : DARK_THEME_WALL;
}

/** How far past its cells a wall reaches, in CSS pixels: it fades out over the second half. */
export const CELL_WALL_REACH = 24;

/**
 * How the membrane is drawn. Both melt nodes and links together with smooth joins. `"cells"` also
 * gives each node a light blob, its cell, a little bigger than the node, and divides the membrane
 * between cells with straight walls, like bubbles packed in goo.
 */
export type OrganicStyle = "goo" | "cells";

/**
 * Where a node's label was drawn in the last frame, for hit tests: its box (background included) in
 * CSS pixels, how opaque it was (0: not drawn), its place in the drawing order (later labels are
 * drawn over earlier ones), and the circle (x, y, radius) its text was cut off outside, or null.
 */
export interface LabelBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  alpha: number;
  order: number;
  clip: [number, number, number] | null;
}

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
  /**
   * The layer of the renderer's image array holding the node's image, once it has loaded. The
   * image covers the node's shape inside its stroke, over `fill` where it is transparent, and the
   * node has no label.
   */
  imageLayer?: number | null;
  /**
   * How far the node's label is pinned on, 0 to 1: a pinned label is drawn at least its plain
   * size, whatever the lens and the label opacity say, faded only with the node itself, and never
   * cut off by the label clip circle. It is hidden only while the node is in the background of a
   * hover (another node's neighbourhood is highlighted), as far as the hover has faded in. Left
   * out, nothing is pinned.
   */
  labelPin?: number;
  /**
   * How far the node has faded in since a director revealed it, 0 to 1; `projectNodes` draws (and
   * so hit-tests) it only that far. Left out, it is fully in.
   */
  reveal?: number;
  /** Whether the node pops in as it fades in, growing past its size and back (see `popScale`). */
  revealPop?: boolean;
  /** Where `buildScene` last drew the node's label (see `LabelBox`); `hitTest` reads it. */
  labelBox?: LabelBox;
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
  /** Defaults to "goo". */
  organicStyle?: OrganicStyle;
  /** Cells: CSS pixels each cell reaches past its node. Defaults to `DEFAULT_CELL_PX`. */
  cellSize?: number;
  linkThickness: number;
  arrows: boolean;
  textFadeThreshold: number;
  focusOnHover: boolean;
  /**
   * Opacity, 0 to 1, of the box drawn in the background colour behind each label, so labels stay
   * readable over nodes and links. 0 draws none.
   */
  labelBackground?: number;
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
  /** Nodes and links, summed into the membrane's field. */
  field: InstanceBuffer;
  /** Cells: one per node, for the walls between them. */
  cells: InstanceBuffer;
  lines: InstanceBuffer;
  arrows: InstanceBuffer;
  nodes: InstanceBuffer;
}

/**
 * The box (left, top, right, bottom, in CSS pixels) round everything the membrane's field pass can
 * draw for `field`'s shapes: each one's segment (a node's is a point) grown by its larger radius,
 * at least `minRadius`, and then by `pad`. Null with no shapes.
 */
export function fieldBounds(
  field: InstanceBuffer,
  pad: number,
  minRadius = 0,
): [number, number, number, number] | null {
  if (field.count === 0) return null;
  const d = field.data;
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (let o = 0; o < field.count * FIELD_STRIDE; o += FIELD_STRIDE) {
    const reach = Math.max(d[o + 5]!, d[o + 6]!, minRadius) + pad;
    left = Math.min(left, Math.min(d[o + 1]!, d[o + 3]!) - reach);
    right = Math.max(right, Math.max(d[o + 1]!, d[o + 3]!) + reach);
    top = Math.min(top, Math.min(d[o + 2]!, d[o + 4]!) - reach);
    bottom = Math.max(bottom, Math.max(d[o + 2]!, d[o + 4]!) + reach);
  }
  return [left, top, right, bottom];
}

/** Index into `Scene.layers`. */
export const RECEDING = 0;
export const BACKGROUND = 1;
export const HIGHLIGHT = 2;
export const LAYER_COUNT = 3;

export interface Scene {
  /**
   * Membrane settings, shared by every layer; null draws links as plain lines. `blend` is the
   * smoothing distance; `edgeWidth` is half the width of a link at its thinnest, and of a wall
   * between cells; `wall` is the colour walls are mixed towards and how far (see `wallTint`).
   */
  membrane: {
    style: OrganicStyle;
    blend: number;
    edgeWidth: number;
    wall: [number, number, number, number];
  } | null;
  /** Half the width of plain lines, in CSS pixels. */
  lineHalfWidth: number;
  labelColor: RGB;
  /** The background behind labels: colour and opacity (0: none). */
  labelBackground: [number, number, number, number];
  /**
   * Circle (centre x, centre y, radius, in CSS pixels) outside which the renderer cuts label text
   * off, pixel by pixel; a radius of 0 cuts nothing.
   */
  labelClip: [number, number, number];
  /**
   * Back to front: `RECEDING`, a neighbourhood whose highlight is fading out; `BACKGROUND`, everything
   * that isn't highlighted; and `HIGHLIGHT`, the hovered node, its links and its neighbours. Each has
   * its own membrane, so a background link never melts into a highlighted one, and nothing in the
   * background can be drawn over the highlight. See `layerOpacities` for how an element fades from
   * one to another.
   */
  layers: [SceneLayer, SceneLayer, SceneLayer];
  /** Drawn last, over every layer. */
  labels: InstanceBuffer;
}

function createLayer(): SceneLayer {
  return {
    glow: 0,
    field: new InstanceBuffer(FIELD_STRIDE),
    cells: new InstanceBuffer(CELL_STRIDE),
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
    labelBackground: [0, 0, 0, 0],
    labelClip: [0, 0, 0],
    layers: [createLayer(), createLayer(), createLayer()],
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

/**
 * How big a node popping in is drawn, `t` (0 to 1) of the way in: from nothing, past its size (by
 * about a tenth) and back. An ease-out-back curve run on `t²`, so the node starts growing slowly
 * (5% of its size a tenth of the way in) and does most of its growing in the middle.
 */
export function popScale(t: number): number {
  const c = 1.70158;
  const u = t * t - 1;
  return Math.max(0, 1 + (c + 1) * u * u * u + c * u * u);
}

/**
 * Runs every node through the fit and the lens, filling in its `screen` position. A node still
 * fading in after being revealed is shown only as far as it is (see `RenderNode.reveal`).
 */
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
    const reveal = n.reveal ?? 1;
    if (reveal < 1) {
      s.visibility *= smoothstep(0, 1, reveal);
      if (n.revealPop) s.scale *= popScale(reveal);
    }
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
    const gap = Math.hypot(n.screen.x - x, n.screen.y - y) - radiusOf(n);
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

/**
 * How opaque an element's membrane is drawn in each layer (indexed as `Scene.layers`), given
 * whether it is `active` and how far it is highlighted, `lit` (eased). Nodes, lines and arrows look
 * the same in every layer, so they simply switch between the background and the highlight with
 * `active`.
 *
 * Which layer is in front changes at once with the hover: an active element is drawn opaque in the
 * highlight, over everything else, and an inactive one is behind every active one. What fades is
 * how its membrane looks: in the background it melts into its neighbours and has a halo, and in the
 * other layers it does neither. So the membrane is also drawn in the background, at 1 - `lit`
 * (shrinking as it fades; see FIELD_FS). There, it shows those differences fading out from under
 * an active element's copy, or fades in over an inactive element's copy, which stays opaque behind
 * the whole background until it is gone.
 */
export function layerOpacities(active: boolean, lit: number): [number, number, number] {
  const back = 1 - clamp(lit, 0, 1);
  return active ? [0, back, 1] : [back < 1 - HIDDEN ? 1 : 0, back, 0];
}

/** Node `n`'s radius on screen, in pixels. */
function radiusOf(n: RenderNode): number {
  return n.sim.radius * n.screen.scale;
}

/** Whether screen point (sx, sy) is on visible node `n`, give or take a few pixels of slack. */
function isOver(n: RenderNode, sx: number, sy: number): boolean {
  if (n.screen.visibility < 0.5) return false;
  return Math.hypot(sx - n.screen.x, sy - n.screen.y) < radiusOf(n) + 4;
}

/** The node closest to screen point (sx, sy) of those it is over, or null. */
function closestOver(nodes: RenderNode[], sx: number, sy: number): RenderNode | null {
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

/** Whether screen point (sx, sy) is on node `n`'s label as last drawn, clear enough to click. */
function isOverLabel(n: RenderNode, sx: number, sy: number): boolean {
  const box = n.labelBox;
  if (!box || box.alpha < LABEL_HIT_ALPHA) return false;
  if (sx < box.left || sx > box.right || sy < box.top || sy > box.bottom) return false;
  // Text cut off by the label clip isn't there to click.
  return !box.clip || Math.hypot(sx - box.clip[0], sy - box.clip[1]) <= box.clip[2];
}

/** The node whose label, as last drawn, is under screen point (sx, sy): the topmost one, or null. */
function labelOver(nodes: RenderNode[], sx: number, sy: number): RenderNode | null {
  let top: RenderNode | null = null;
  for (const n of nodes) {
    if (isOverLabel(n, sx, sy) && (!top || n.labelBox!.order > top.labelBox!.order)) top = n;
  }
  return top;
}

/**
 * The visible node under screen point (sx, sy), or whose label is (as `buildScene` last drew it),
 * or null. Nodes get a few pixels of slack. Labels are drawn over the nodes, so a label wins over
 * a node under it, the topmost label over the rest. While the point is still on `held` (the
 * highlighted node) itself, though, that node wins, so a neighbour or a label drifting over it
 * can't take a click meant for it.
 */
export function hitTest(
  nodes: RenderNode[],
  sx: number,
  sy: number,
  held: RenderNode | null = null,
): RenderNode | null {
  if (held && isOver(held, sx, sy)) return held;
  return labelOver(nodes, sx, sy) ?? closestOver(nodes, sx, sy);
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
  /**
   * Draw the highlighted neighbourhood's labels as labels are drawn with nothing highlighted: at
   * their plain size, fading in as the lens makes their node bigger (see `textFadeThreshold`), and
   * out as the lens hides the node and away from the lens centre. They are only spared the fading
   * out that hides the rest of the labels behind a highlight. Otherwise highlighted labels are
   * drawn at full strength and at least their plain size, even where the lens hides their nodes.
   * For the scroll lens (touch screens), where those would crowd a small screen.
   */
  plainLabels?: boolean;
}

export function buildScene(input: SceneInput, scene: Scene = createScene()): Scene {
  const { nodes, links, hoveredId, options: opts, palette } = input;
  const hover = clamp(input.hoverAmount ?? (hoveredId !== null ? 1 : 0), 0, 1);
  // Nodes, lines and arrows: in front from the moment they are highlighted.
  const layerOf = (item: RenderNode | RenderLink) =>
    scene.layers[item.active ? HIGHLIGHT : BACKGROUND];
  // Calls `draw` with each layer `item`'s membrane is drawn in and how opaque it is there: one
  // layer at rest, two while it fades between them.
  const eachMembraneLayer = (
    item: RenderNode | RenderLink,
    draw: (layer: SceneLayer, opacity: number) => void,
  ) => {
    const opacities = layerOpacities(item.active, highlightOf(item));
    for (let index = 0; index < LAYER_COUNT; index++) {
      const opacity = opacities[index]!;
      if (opacity > HIDDEN) draw(scene.layers[index]!, opacity);
    }
  };

  scene.labelColor = palette.dark;
  scene.labelBackground = [...palette.light, clamp(opts.labelBackground ?? 0, 0, 1)];
  const clip = input.labelClip;
  scene.labelClip = clip && clip.radius > 0 ? [clip.x, clip.y, clip.radius] : [0, 0, 0];
  for (const layer of scene.layers) {
    layer.field.reset();
    layer.cells.reset();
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
  const putLinkColor = (d: Float32Array, o: number, link: RenderLink) =>
    mixRgbInto(d, o, restLinkColor, palette.gray, highlightOf(link));
  const putArrowColor = (d: Float32Array, o: number, link: RenderLink) =>
    mixRgbInto(d, o, restArrowColor, palette.gray, highlightOf(link));

  if (opts.organic) {
    const style: OrganicStyle = opts.organicStyle === "cells" ? "cells" : "goo";
    scene.membrane = {
      style,
      blend: BASE_BLEND_PX * opts.organicBlend,
      edgeWidth: Math.max(opts.linkThickness, 0.5) / 2,
      wall: wallTint(palette),
    };
    scene.lineHalfWidth = 0;
    // Only the background has a halo, so the highlight's edges stay crisp against it.
    scene.layers[RECEDING].glow = 0;
    scene.layers[BACKGROUND].glow = opts.organicGlow;
    scene.layers[HIGHLIGHT].glow = 0;
    // Each layer's nodes and links merge into its own membrane. With cells, a node's blob is its
    // cell, bigger than the node and lighter, so the node stands out inside it: the colour of a
    // link, a little darker when highlighted, tinted like the node.
    const cells = style === "cells";
    const grow = cells ? Math.max(0, opts.cellSize ?? DEFAULT_CELL_PX) : 0;
    const litCell = mixRgb(palette.lightgray, palette.gray, 0.3);
    for (const n of nodes) {
      const v = n.screen.visibility;
      if (v <= HIDDEN) continue;
      const dim = nodeDim(n);
      const r = radiusOf(n) + grow;
      eachMembraneLayer(n, (layer, opacity) => {
        const o = layer.field.alloc();
        const d = layer.field.data;
        d[o] = 0;
        d[o + 1] = n.screen.x;
        d[o + 2] = n.screen.y;
        d[o + 3] = n.screen.x;
        d[o + 4] = n.screen.y;
        d[o + 5] = r;
        d[o + 6] = r;
        d[o + 10] = v;
        d[o + 11] = v;
        d[o + 12] = opacity;
        if (!cells) {
          mixRgbInto(d, o + 7, n.stroke, palette.light, dim);
          return;
        }
        mixRgbInto(d, o + 7, restLinkColor, litCell, highlightOf(n));
        for (let k = 0; k < 3; k++) {
          const own = lerp(n.stroke[k]!, palette.light[k]!, dim);
          d[o + 7 + k] = lerp(d[o + 7 + k]!, own, CELL_TINT);
        }
        const c = layer.cells.alloc();
        const e = layer.cells.data;
        e[c] = n.screen.x;
        e[c + 1] = n.screen.y;
        // A cell shrinks away with its node, as its blob does.
        e[c + 2] = r * v;
        e[c + 3] = 0;
      });
    }
    for (const link of links) {
      if (!link.drawLine) continue;
      const s = link.source;
      const t = link.target;
      if (s.screen.visibility <= HIDDEN && t.screen.visibility <= HIDDEN) continue;
      eachMembraneLayer(link, ({ field }, opacity) => {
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
        putLinkColor(d, o + 7, link);
        // A link fades out along its length towards a node that is shrinking away.
        d[o + 10] = s.screen.visibility;
        d[o + 11] = t.screen.visibility;
        d[o + 12] = opacity;
      });
    }
  } else {
    // Links as plain lines, each in front as soon as it is highlighted.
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
        putLinkColor(d, o + 4, link);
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
      putArrowColor(d, o + 5, link);
      d[o + 8] = v;
    }
  }

  // The hovered node and its label go last, so none of its neighbours is drawn over them.
  const hovered = hoveredId === null ? undefined : nodes.find((n) => n.sim.id === hoveredId);
  for (const n of nodes) {
    if (n !== hovered) pushNode(layerOf(n).nodes, n, nodeDim(n), palette.light);
  }
  if (hovered) pushNode(layerOf(hovered).nodes, hovered, nodeDim(hovered), palette.light);

  // No label is where it was until it is drawn again.
  for (const n of nodes) if (n.labelBox) n.labelBox.alpha = 0;
  const labelOpacity = clamp(input.labelOpacity ?? 1, 0, 1);
  if (labelOpacity <= HIDDEN && !nodes.some((n) => (n.labelPin ?? 0) > HIDDEN)) return scene;

  const plain = input.plainLabels === true;
  for (const n of nodes) {
    if (n !== hovered) pushNodeLabel(scene, n, opts, hover, labelOpacity, input.bounds, plain);
  }
  if (hovered) pushNodeLabel(scene, hovered, opts, hover, labelOpacity, input.bounds, plain);

  return scene;
}

/** Adds node `n`, its colours faded `dim` of the way to `bg`; vanished nodes are left out. */
function pushNode(buf: InstanceBuffer, n: RenderNode, dim: number, bg: RGB) {
  const v = n.screen.visibility;
  if (v <= HIDDEN) return;
  const r = radiusOf(n);
  const o = buf.alloc();
  const d = buf.data;
  d[o] = n.screen.x;
  d[o + 1] = n.screen.y;
  d[o + 2] = r;
  d[o + 3] = n.shape;
  mixRgbInto(d, o + 4, n.fill, bg, dim);
  mixRgbInto(d, o + 7, n.stroke, bg, dim);
  d[o + 10] = r * n.strokeFactor;
  d[o + 11] = v;
  // An image is faded towards the fill (already faded towards `bg`) as far as the colours are.
  d[o + 12] = dim;
  d[o + 13] = hasImage(n) ? n.imageLayer! : -1;
}

function hasImage(n: RenderNode): boolean {
  return n.imageLayer != null && n.imageLayer >= 0;
}

/**
 * Node `n`'s label, crossfaded by how far it is highlighted between its plain look and its look
 * in a hovered neighbourhood. Plain, it fades in as the lens makes its node bigger and out away
 * from the lens centre, and out altogether as far as the graph is hovered (`hover`). Highlighted,
 * it is at least its plain size and faded only by the label radius, whatever the lens is doing;
 * with `plain` (see `SceneInput.plainLabels`), it keeps its plain look instead, only not faded
 * out by the hover. Either way it is faded by `opacity`. A pinned label (`labelPin`) is shown
 * regardless, as far as it is pinned and its node is visible, unless its node is in the
 * background of a hover: it fades out as far as the graph is hovered and the node isn't
 * highlighted.
 */
function pushNodeLabel(
  scene: Scene,
  n: RenderNode,
  opts: SceneOptions,
  hover: number,
  opacity: number,
  bounds: SceneInput["bounds"],
  plain = false,
) {
  // A node drawn as an image is its own label.
  if (hasImage(n)) return;
  const lit = plain ? 0 : highlightOf(n);
  // How far the hover hides the label: not at all as far as its node is highlighted.
  const hidden = hover * (1 - highlightOf(n));
  // A pinned label stays, except on a node in the background of a hover.
  const pin = clamp(n.labelPin ?? 0, 0, 1) * (1 - hidden);
  const plainScale = labelScale(n.screen.scale);
  const plainFade = plain ? 1 - hidden : 1 - hover;
  const plainAlpha =
    lit < 1 && plainFade > 0
      ? textAlpha(n.screen.scale, opts.textFadeThreshold) * n.screen.visibility * plainFade
      : 0;
  const alpha = Math.max(
    n.screen.labelRange * opacity * lerp(plainAlpha, 1, lit),
    pin * n.screen.visibility,
  );
  if (alpha <= HIDDEN) return;
  const grow = Math.max(lit, pin);
  const scale = grow > 0 ? lerp(plainScale, Math.max(plainScale, 1), grow) : plainScale;
  pushLabel(scene, n, scale, alpha, bounds, pin > HIDDEN);
}

function pushLabel(
  scene: Scene,
  n: RenderNode,
  scale: number,
  alpha: number,
  bounds: SceneInput["bounds"],
  unclipped = false,
) {
  const rect = n.label;
  if (!rect || rect.w <= 0) return;
  const w = rect.w * scale;
  const h = rect.h * scale;
  const r = radiusOf(n);
  // Centred under the node.
  let x = n.screen.x - w / 2;
  let y = n.screen.y + r + 5 * scale;
  if (bounds) {
    // A node wholly off the canvas (a graph bigger than it) takes its label with it.
    if (
      !unclipped &&
      (n.screen.x + r < 0 ||
        n.screen.y + r < 0 ||
        n.screen.x - r > bounds.width ||
        n.screen.y - r > bounds.height)
    ) {
      return;
    }
    // Slide labels back inside the canvas, and put them above a node near the bottom edge.
    const pad = bounds.padding;
    x = clamp(x, pad, Math.max(pad, bounds.width - pad - w));
    if (y + h > bounds.height - pad) y = n.screen.y - r - 5 * scale - h;
    y = Math.max(y, pad);
  }
  // Skip a label placed wholly outside the clip circle: the renderer would cut all of it off.
  const [cx, cy, cr] = scene.labelClip;
  if (!unclipped && cr > 0 && distanceOutside(cx, cy, x, y, x + w, y + h) >= cr) return;
  // Where it is drawn, background and all, for hit tests.
  const box = (n.labelBox ??= {
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    alpha: 0,
    order: 0,
    clip: null,
  });
  const padX = LABEL_BACKGROUND_PAD[0] * scale;
  const padY = LABEL_BACKGROUND_PAD[1] * scale;
  box.left = x - padX;
  box.top = y - padY;
  box.right = x + w + padX;
  box.bottom = y + h + padY;
  box.alpha = alpha;
  box.order = scene.labels.count;
  box.clip = !unclipped && cr > 0 ? scene.labelClip : null;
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
  d[o + 8] = unclipped ? -alpha : alpha;
  d[o + 9] = scale;
}
