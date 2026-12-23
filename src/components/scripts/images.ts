// Nodes drawn as images: each loaded image is cropped to the centred square of its visible part and
// drawn into a square canvas of its own, one layer of the renderer's image texture array. Image
// nodes then draw in the same instanced call as every other node, and each layer has its own
// mipmaps, so a small node never samples a neighbouring image or the gap around it. The node
// shader maps the node's bounding square (a disc's or a diamond's) onto its layer.

import { clamp } from "./math";

/** Part of an image, in its own pixels. */
export interface SourceRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The largest square centred in `rect`: a wide rect loses its sides, a tall one its top and bottom. */
export function centredSquare(rect: SourceRect): SourceRect {
  const side = Math.min(rect.width, rect.height);
  return {
    x: rect.x + (rect.width - side) / 2,
    y: rect.y + (rect.height - side) / 2,
    width: side,
    height: side,
  };
}

/** The largest centred square of a `width` x `height` image, so it covers a node without being stretched. */
export function coverSquare(width: number, height: number): SourceRect {
  return centredSquare({ x: 0, y: 0, width, height });
}

/** Alpha (0 to 255) above which a pixel counts as part of the picture rather than its margin. */
const OPAQUE = 8;

/**
 * The smallest rect holding every pixel of `width` x `height` RGBA `data` more opaque than
 * `threshold`, or null if none is.
 */
export function opaqueBounds(
  data: ArrayLike<number>,
  width: number,
  height: number,
  threshold = OPAQUE,
): SourceRect | null {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    const row = y * width * 4;
    for (let x = 0; x < width; x++) {
      if (data[row + x * 4 + 3]! <= threshold) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      maxY = y;
    }
  }
  return maxX < 0 ? null : { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

/** Texels in all image layers together, at most: as much as one 4096 x 4096 texture. */
const LAYER_BUDGET = 4096 * 4096;

/**
 * Side in pixels of each image layer, for `count` images drawn at most `maxRadius` CSS pixels
 * across at `dpr`: a power of two from 32 to 256, so every mipmap level halves it exactly, and
 * smaller when there are so many images that they would take more than one big texture.
 */
export function imageLayerSize(maxRadius: number, dpr: number, count = 1): number {
  const wanted = clamp(2 * maxRadius * Math.max(dpr, 1), 32, 256);
  let size = Math.pow(2, Math.ceil(Math.log2(wanted)));
  while (size > 32 && count * size * size > LAYER_BUDGET) size /= 2;
  return size;
}

/** Image size in its own pixels, or null if it has none (such as an SVG without a size). */
function naturalSize(image: HTMLImageElement): [number, number] | null {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  return width > 0 && height > 0 ? [width, height] : null;
}

function canvas2d(
  width: number,
  height: number,
  options?: CanvasRenderingContext2DSettings,
): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", options);
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  return [canvas, ctx];
}

/** Pixels along the longer side of the copy an image's transparent margins are found on. */
const PROBE = 128;

/**
 * Draws `image` into a new `size` x `size` canvas: the centred square of its visible part, so a
 * transparent margin round the picture neither leaves the node uncovered nor pushes the picture
 * off centre. An opaque image is simply cropped to its centred square. Null if it can't be drawn.
 */
export function renderImageLayer(image: HTMLImageElement, size: number): HTMLCanvasElement | null {
  // Everything is drawn with the whole image mapped onto a box of its shape, so the crop never
  // depends on how a browser sizes an image with no size of its own (an SVG with only a viewBox),
  // which is then taken to be square.
  const natural = naturalSize(image);
  const aspect = natural ? natural[0] / natural[1] : 1;
  const pw = aspect >= 1 ? PROBE : Math.max(1, Math.round(PROBE * aspect));
  const ph = aspect >= 1 ? Math.max(1, Math.round(PROBE / aspect)) : PROBE;
  const whole = { x: 0, y: 0, width: pw, height: ph };
  let visible: SourceRect | null = whole;
  const probe = canvas2d(pw, ph, { willReadFrequently: true });
  const out = canvas2d(size, size);
  if (!probe || !out) return null;
  try {
    probe[1].drawImage(image, 0, 0, pw, ph);
  } catch (_err) {
    // A broken image throws instead of drawing; its node stays a plain one.
    return null;
  }
  try {
    visible = opaqueBounds(probe[1].getImageData(0, 0, pw, ph).data, pw, ph);
  } catch (_err) {
    // Unreadable pixels (an image from another site without CORS) keep the whole image.
  }
  // A wholly transparent image has nothing to centre on.
  const crop = centredSquare(visible ?? whole);
  // Probe pixels to layer pixels: the crop fills the layer, and the rest falls off its edges.
  const k = size / crop.width;
  try {
    out[1].drawImage(image, -crop.x * k, -crop.y * k, pw * k, ph * k);
  } catch (_err) {
    return null;
  }
  return out[0];
}

// Images are shared by every graph on the page, and kept between page loads in the same session.
const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

/**
 * Loads the image at `url`, resolving to null if it fails. Images are requested with CORS, as WebGL
 * can only draw images it may read: an image from another site that doesn't allow that fails.
 */
export function loadImage(url: string): Promise<HTMLImageElement | null> {
  let pending = imageCache.get(url);
  if (!pending) {
    pending = new Promise((resolve) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.decoding = "async";
      image.onload = () => resolve(image);
      image.onerror = () => {
        console.warn("[Graph] Could not load the image for a node:", url);
        resolve(null);
      };
      image.src = url;
    });
    imageCache.set(url, pending);
  }
  return pending;
}
