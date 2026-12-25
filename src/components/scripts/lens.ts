// Stage 1b: map the laid-out graph onto the canvas through a radial lens, so the whole graph stays
// inside the canvas and nodes grow near the lens centre and shrink towards the rim, like M. C.
// Escher's "Circle Limit" prints.
//
// Points are mapped along the ray from the lens centre: a point's distance from the centre, as a
// fraction x of the distance B from the centre to the canvas edge in that direction, moves to
// f(x) * B. With the "focus" lens f(x) <= 1, so the rim is never crossed. Each node is scaled by
// how much the map stretches space where it sits: sqrt(radial stretch f'(x) * tangential stretch f(x)/x).
//
// - "focus" (desktop): a Sarkar-Brown fisheye, f(x) = (m x) / ((m - 1) x + 1) for x in 0..1. It
//   follows the mouse; the layout is fitted to the canvas, so the rim stays put while the area
//   under the pointer is magnified m times. With m below 1 the same map runs in reverse: space is
//   drawn in towards the centre, which pulls the graph towards a mouse approaching from outside.
//   Nodes grow by the inverse of the centre contraction, easing back to normal size at the far rim.
//   A graph bigger than the canvas runs on past the margin: there the map goes on in a straight
//   line at the slope it has at the margin, so what lies beyond is carried off the canvas.
// - "scroll" (touch): the same fisheye, held at the canvas centre as if the mouse never left it.
//   The layout is fitted as for "focus" but dragged underneath the lens, so parts of it pass the
//   margin: there the map carries on past x = 1, rising towards m / (m - 1), and the nodes, already
//   shrunk to 1 / sqrt(m) of their size at the margin, keep shrinking out of sight.

import { clamp, lerp, smoothstep } from "./math";

export type LensMode = "focus" | "scroll";

export interface Lens {
  mode: LensMode;
  /** Canvas size in CSS pixels. */
  width: number;
  height: number;
  /** Space kept clear inside the canvas edge, in CSS pixels. */
  margin: number;
  /** Lens centre in CSS pixels. */
  cx: number;
  cy: number;
  /**
   * Magnification at the centre. At least 1 for "scroll"; "focus" also takes values down to 0.05,
   * which contract the graph towards the centre instead.
   */
  magnification: number;
  /**
   * Focus lens: crossfade towards the same lens at another magnification. Positions along each ray
   * and node scales are interpolated `amount` of the way (0 to 1), so a pull (below 1) can turn
   * into magnification without passing through the plain layout on the way.
   */
  mix?: { magnification: number; amount: number } | null;
}

export interface Projected {
  x: number;
  y: number;
  /** How much a node at this point is scaled. */
  scale: number;
}

/** The canvas margin in effect: `lens.margin`, but never more than half the canvas. */
export function effectiveMargin(lens: Lens): number {
  return Math.min(lens.margin, lens.width / 2, lens.height / 2);
}

/** Keeps a lens centre inside the canvas margin, where the map is defined. */
export function clampCentre(lens: Lens, x: number, y: number): [number, number] {
  const m = effectiveMargin(lens);
  return [clamp(x, m, lens.width - m), clamp(y, m, lens.height - m)];
}

/** Distance from the lens centre to the canvas margin along the unit direction (dx, dy). */
function boundaryDistance(lens: Lens, dx: number, dy: number): number {
  const m = effectiveMargin(lens);
  let t = Infinity;
  if (dx > 1e-9) t = Math.min(t, (lens.width - m - lens.cx) / dx);
  else if (dx < -1e-9) t = Math.min(t, (lens.cx - m) / -dx);
  if (dy > 1e-9) t = Math.min(t, (lens.height - m - lens.cy) / dy);
  else if (dy < -1e-9) t = Math.min(t, (lens.cy - m) / -dy);
  return Math.max(t, 1e-6);
}

function clampMagnification(mode: LensMode, m: number) {
  return Math.max(mode === "focus" ? 0.05 : 1, m);
}

function magnificationOf(lens: Lens) {
  return clampMagnification(lens.mode, lens.magnification);
}

// Reused by mixOf: project runs for every node every frame, so it shouldn't allocate.
const mixScratch = { m: 1, a: 0 };

/**
 * The crossfade in effect, if any: the second magnification and how far towards it. The result is
 * shared between calls, so read it before calling again.
 */
function mixOf(lens: Lens): { m: number; a: number } | null {
  const mix = lens.mode === "focus" ? lens.mix : null;
  if (!mix || !(mix.amount > 0)) return null;
  mixScratch.m = clampMagnification(lens.mode, mix.magnification);
  mixScratch.a = Math.min(1, mix.amount);
  return mixScratch;
}

/**
 * Focus map at magnification m, for x = distance / boundary distance. In 0..1 it is the fisheye;
 * past the margin (a graph bigger than the canvas) it carries on in a straight line at the slope
 * it reaches there, 1/m, so the rest of the graph runs on off the canvas.
 */
function focusF(m: number, x: number): number {
  if (x > 1) return 1 + (x - 1) / m;
  return (m * x) / ((m - 1) * x + 1);
}

/** The inverse of `focusF`: the x that the focus map at magnification m takes to f. */
function focusInverse(m: number, f: number): number {
  if (f > 1) return 1 + (f - 1) * m;
  return f / (m - (m - 1) * f);
}

/** How much the focus map at magnification m scales a node at x, where it maps x to f. */
function focusScale(m: number, x: number, f: number): number {
  // Contracting space gathers nodes around the pointer. Grow from 1/m at the centre to 1 at the
  // far rim, so the outside-pointer effect never shrinks nodes.
  if (m < 1) return Math.pow(m, x - 1);
  // Past the margin the map stretches by 1/m along the ray and f/x across it.
  if (x > 1) return Math.sqrt(f / x / m);
  const denom = (m - 1) * x + 1;
  return Math.sqrt((m / (denom * denom)) * (f / x));
}

/**
 * Scroll map at magnification m (at least 1): the fisheye of `focusF` for x in 0..1, and past the
 * margin the same curve carried on, rising towards m / (m - 1), so nodes scrolled out of the lens
 * shrink out of sight.
 */
function scrollF(m: number, x: number): number {
  return (m * x) / ((m - 1) * x + 1);
}

/** How much the scroll map at magnification m scales a node at x, where it maps x to f. */
function scrollScale(m: number, x: number, f: number): number {
  const denom = (m - 1) * x + 1;
  return Math.sqrt((m / (denom * denom)) * (f / x));
}

/** Maps layout point (ux, uy), in canvas pixels, to the screen. Writes into and returns `out`. */
export function project(
  lens: Lens,
  ux: number,
  uy: number,
  out: Projected = { x: 0, y: 0, scale: 1 },
): Projected {
  const m = magnificationOf(lens);
  const mix = mixOf(lens);
  const dx = ux - lens.cx;
  const dy = uy - lens.cy;
  const r = Math.hypot(dx, dy);
  if (r < 1e-9) {
    const centre = (mm: number) => (mm < 1 ? 1 / mm : mm);
    out.x = lens.cx;
    out.y = lens.cy;
    out.scale = mix ? lerp(centre(m), centre(mix.m), mix.a) : centre(m);
    return out;
  }
  const nx = dx / r;
  const ny = dy / r;
  const b = boundaryDistance(lens, nx, ny);
  const x = r / b;
  let f: number;
  if (lens.mode === "focus") {
    f = focusF(m, x);
    out.scale = focusScale(m, x, f);
    if (mix) {
      const fm = focusF(mix.m, x);
      f = lerp(f, fm, mix.a);
      out.scale = lerp(out.scale, focusScale(mix.m, x, fm), mix.a);
    }
  } else {
    f = scrollF(m, x);
    out.scale = scrollScale(m, x, f);
  }
  out.x = lens.cx + nx * f * b;
  out.y = lens.cy + ny * f * b;
  return out;
}

/** Inverse of `project`: the layout point shown at screen point (sx, sy). */
export function unproject(lens: Lens, sx: number, sy: number): [number, number] {
  const m = magnificationOf(lens);
  const dx = sx - lens.cx;
  const dy = sy - lens.cy;
  const r = Math.hypot(dx, dy);
  if (r < 1e-9) return [lens.cx, lens.cy];
  const nx = dx / r;
  const ny = dy / r;
  const b = boundaryDistance(lens, nx, ny);
  let x: number;
  const mix = mixOf(lens);
  if (mix) {
    // Both maps rise along the ray, through 1 at the margin, so their blend does too: bisect for
    // x. Past the margin each rises at least as fast as the one with the greater magnification,
    // so the x that one maps to f bounds the search.
    const f = r / b;
    let lo = 0;
    let hi = f > 1 ? focusInverse(Math.max(m, mix.m), f) : 1;
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2;
      const blended = lerp(focusF(m, mid), focusF(mix.m, mid), mix.a);
      if (blended < f) lo = mid;
      else hi = mid;
    }
    x = (lo + hi) / 2;
  } else if (lens.mode === "focus") {
    x = focusInverse(m, r / b);
  } else {
    // Past the margin the map approaches m / (m - 1) and never reaches it.
    const limit = m > 1 ? (m / (m - 1)) * (1 - 1e-9) : Infinity;
    const f = Math.min(r / b, limit);
    x = f / (m - (m - 1) * f);
  }
  return [lens.cx + nx * x * b, lens.cy + ny * x * b];
}

/**
 * Focus lens at magnification `m` (at least 1): how far out along any ray from the lens centre,
 * as a fraction of the way to the canvas margin, nodes are still drawn at least `minScale` times
 * their plain size. The scale there is m / ((m - 1) x + 1)^1.5, falling steadily from m at the
 * centre to 1 / m at the rim.
 */
export function focusKeepFraction(m: number, minScale: number): number {
  if (!(m > 1 + 1e-9) || !(minScale > 0)) return 1;
  return clamp((Math.pow(m / minScale, 2 / 3) - 1) / (m - 1), 0, 1);
}

/**
 * The box (left, top, right, bottom, in canvas pixels) of layout points that lie within `fraction`
 * of the way from the lens centre to the canvas margin: the margin box shrunk towards the centre.
 * Hard against an edge, the box only extends away from it.
 */
export function keepBox(lens: Lens, fraction: number): [number, number, number, number] {
  const m = effectiveMargin(lens);
  const f = clamp(fraction, 0, 1);
  return [
    lens.cx - f * Math.max(lens.cx - m, 0),
    lens.cy - f * Math.max(lens.cy - m, 0),
    lens.cx + f * Math.max(lens.width - m - lens.cx, 0),
    lens.cy + f * Math.max(lens.height - m - lens.cy, 0),
  ];
}

/** The lens scale at and below which `visibility` has hidden a node altogether. */
export function goneScale(hideScale: number): number {
  return (2 / 3) * hideScale;
}

/**
 * How much of a node is left once the lens has shrunk it to `lensScale` times its size in the plain
 * layout. Nodes are fully shown down to `hideScale`, fade out below it, and are gone at two thirds
 * of it (`goneScale`). A `hideScale` of 0 never hides anything.
 */
export function visibility(lensScale: number, hideScale: number): number {
  if (!(hideScale > 0)) return 1;
  return smoothstep(goneScale(hideScale), hideScale, lensScale);
}

/** Distance from point (x, y) to the rectangle (left, top, right, bottom); 0 inside it. */
export function distanceOutside(
  x: number,
  y: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
): number {
  const dx = Math.max(left - x, 0, x - right);
  const dy = Math.max(top - y, 0, y - bottom);
  return Math.hypot(dx, dy);
}

/**
 * How strongly the lens works for a pointer `distance` pixels outside the canvas: nothing at
 * `reach` pixels away, rising in a straight line to full strength at the canvas edge and inside.
 */
export function lensStrength(distance: number, reach: number): number {
  if (distance <= 0) return 1;
  if (!(reach > 0)) return 0;
  return Math.max(0, 1 - distance / reach);
}

/** Labels start fading at this fraction of the label radius. */
const LABEL_FADE_START = 0.7;

/**
 * Opacity of a label on a node `distance` pixels from the lens centre: full within
 * `LABEL_FADE_START` of `radius`, fading out to nothing at `radius`, so no label lies beyond it.
 * A `radius` of 0 shows every label.
 */
export function labelRange(distance: number, radius: number): number {
  if (!(radius > 0)) return 1;
  return 1 - smoothstep(LABEL_FADE_START * radius, radius, distance);
}

/**
 * Width, in CSS pixels, of the soft edge at which label text is cut off at the label radius: the
 * renderer fades each pixel of text out over this band just inside the radius.
 */
export function labelClipFeather(radius: number): number {
  return Math.min(16, 0.25 * radius);
}

/**
 * How much of a mouse move `d` along one axis moves the hovered group against it, with the mouse
 * `offset` pixels from the canvas centre on that axis and `half` pixels from the centre to the
 * edge. A move away from the centre counts in full. A move towards it counts less the further out
 * the mouse is: all of it at the centre, so the group moves back and forth with the mouse there,
 * and less and less towards the edge, none at all on it, so near the edge the group moves inwards
 * and is never pushed out against it.
 *
 * `bias` sets how strong that is. With u the mouse's fraction of the way from the centre to the
 * edge, a move towards the centre counts 1 - bias * u^2 of itself (never below 0), and above 1 a
 * move away from the centre counts 1 + (bias - 1) * u^2, so the group is also pulled in harder
 * near an edge. 1 is the plain curve above; 0 counts every move in full; 2 stops outward moves
 * 71% of the way out and doubles inward ones at the edge.
 */
export function shiftAlong(d: number, offset: number, half: number, bias = 1): number {
  if (!(half > 0) || !(bias > 0)) return d;
  const u = clamp(offset / half, -1, 1);
  if (d * offset >= 0) return bias > 1 ? d * (1 + (bias - 1) * u * u) : d;
  return d * Math.max(0, 1 - bias * u * u);
}
