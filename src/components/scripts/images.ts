// Nodes drawn as images: every loaded image is cropped to a square and drawn into one texture
// atlas, so image nodes draw in the same instanced call as every other node. The node shader maps
// the node's disc onto its square.

import { clamp } from "./math";

/** Where an image sits in the image atlas, as texture coordinates. */
export interface ImageRect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

/** Part of a source image, in its own pixels. */
export interface SourceRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * The largest centred square of a `width` x `height` image, so it covers a round node without being
 * stretched: a wide image loses its sides, a tall one its top and bottom.
 */
export function coverSquare(width: number, height: number): SourceRect {
  const side = Math.min(width, height);
  return { x: (width - side) / 2, y: (height - side) / 2, width: side, height: side };
}

export interface ImageGrid {
  /** Cells per row. */
  columns: number;
  rows: number;
  /** Side of each cell in atlas pixels, its padding included. */
  cell: number;
}

/**
 * A square grid for `count` images, each cell `cellPx` pixels (plus `pad` on every side) if the
 * grid fits in `maxSize`, or smaller cells so it does. Null for no images.
 */
export function imageGrid(
  count: number,
  cellPx: number,
  maxSize: number,
  pad: number,
): ImageGrid | null {
  if (count <= 0) return null;
  const columns = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / columns);
  const fit = Math.floor(maxSize / Math.max(columns, rows));
  const cell = Math.max(2 * pad + 1, Math.min(Math.round(cellPx) + 2 * pad, fit));
  return { columns, rows, cell };
}

/**
 * The atlas cell size, in pixels, for images drawn at most `maxRadius` CSS pixels across, so they
 * stay sharp at their biggest at `dpr`, within 32 to 256 pixels.
 */
export function imageCellSize(maxRadius: number, dpr: number): number {
  return Math.round(clamp(2 * maxRadius * Math.max(dpr, 1), 32, 256));
}

/** Image size in its own pixels, or null if it has none (such as an SVG without a size). */
function naturalSize(image: HTMLImageElement): [number, number] | null {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  return width > 0 && height > 0 ? [width, height] : null;
}

export interface ImageAtlas {
  canvas: HTMLCanvasElement;
  /** One rect per input image in the same order; null where an image was missing or unusable. */
  rects: (ImageRect | null)[];
}

// Blank space around each image so mipmapped sampling never bleeds in a neighbour.
const PAD = 2;

/**
 * Draws each image, cropped to its centred square, into a canvas no bigger than `maxSize` square,
 * `cellPx` pixels a side each (less if they would not fit). Null entries get no rect.
 */
export function buildImageAtlas(
  images: (HTMLImageElement | null)[],
  cellPx: number,
  maxSize: number,
): ImageAtlas | null {
  const grid = imageGrid(images.length, cellPx, maxSize, PAD);
  if (!grid) return null;
  const canvas = document.createElement("canvas");
  canvas.width = grid.columns * grid.cell;
  canvas.height = grid.rows * grid.cell;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const side = grid.cell - 2 * PAD;
  const rects = images.map((image, i): ImageRect | null => {
    if (!image) return null;
    const x = (i % grid.columns) * grid.cell + PAD;
    const y = Math.floor(i / grid.columns) * grid.cell + PAD;
    const size = naturalSize(image);
    try {
      if (size) {
        const src = coverSquare(size[0], size[1]);
        ctx.drawImage(image, src.x, src.y, src.width, src.height, x, y, side, side);
      } else {
        // Without a size of its own (an SVG with only a viewBox), the image fills the square.
        ctx.drawImage(image, x, y, side, side);
      }
    } catch (_err) {
      // A broken image throws instead of drawing; its node stays a plain one.
      return null;
    }
    return {
      u0: x / canvas.width,
      v0: y / canvas.height,
      u1: (x + side) / canvas.width,
      v1: (y + side) / canvas.height,
    };
  });
  return { canvas, rects };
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
