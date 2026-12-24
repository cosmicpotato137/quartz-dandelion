export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Hermite ease from 0 at `edge0` to 1 at `edge1`, clamped outside them (GLSL's smoothstep). */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * How far to move towards a target this frame, `dt` milliseconds long, to move `rate` of the way
 * per 60 fps frame: so easing feels the same at any frame rate.
 */
export function easeFactor(rate: number, dt: number): number {
  return 1 - Math.pow(1 - rate, dt / (1000 / 60));
}
