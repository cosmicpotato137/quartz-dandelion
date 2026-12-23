// Nodes drawn as images: each loaded image is drawn into a square canvas of its own, one layer of
// the renderer's image texture array, and the node shader maps the node's bounding square (a
// disc's or a diamond's) onto its layer. Image nodes then draw in the same instanced call as every
// other node, and each layer has its own mipmaps, so a small node never samples a neighbouring
// image or the gap around it. A picture with a transparent background (a logo) is fitted whole
// inside its node's shape; an opaque one (a photo) covers the node.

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

/** The shape of the node an image is drawn in, and the ring round it. */
export interface ImageFit {
  shape: "disc" | "diamond";
  /** Width of the ring round the image, as a fraction of the node's radius. */
  ring: number;
}

/**
 * How far into the room inside the ring a fitted picture reaches: a little short of a disc's ring;
 * right up to a diamond's, whose corners leave room round a picture anyway.
 */
const FIT_FILL = { disc: 0.9, diamond: 1 };

/** At least this much of its visible part covered, a picture is opaque (a photo, not a logo). */
const OPAQUE_COVER = 0.98;

/** How the visible part of an image sits, in the pixels of the copy it was measured on. */
export interface PictureExtent {
  /** Smallest rect holding every visible pixel. */
  bounds: SourceRect;
  /** Fraction of `bounds` that is visible. */
  cover: number;
  /**
   * Furthest any visible pixel reaches from the centre of `bounds`: straight out for a disc, and
   * as across a diamond (|dx| + |dy|) for a diamond.
   */
  reach: number;
}

/**
 * Where the visible pixels of `width` x `height` RGBA `data` are, and how far they reach from the
 * middle of them in `shape`'s terms (see `PictureExtent`). Null if none is visible.
 */
export function pictureExtent(
  data: ArrayLike<number>,
  width: number,
  height: number,
  shape: ImageFit["shape"],
  threshold = OPAQUE,
): PictureExtent | null {
  const bounds = opaqueBounds(data, width, height, threshold);
  if (!bounds) return null;
  const cx = bounds.x + bounds.width / 2;
  const cy = bounds.y + bounds.height / 2;
  let reach = 0;
  let visible = 0;
  for (let y = bounds.y; y < bounds.y + bounds.height; y++) {
    const row = y * width * 4;
    // The pixel's far corner from the centre.
    const dy = Math.abs(y + 0.5 - cy) + 0.5;
    for (let x = bounds.x; x < bounds.x + bounds.width; x++) {
      if (data[row + x * 4 + 3]! <= threshold) continue;
      visible++;
      const dx = Math.abs(x + 0.5 - cx) + 0.5;
      const d = shape === "diamond" ? dx + dy : Math.hypot(dx, dy);
      if (d > reach) reach = d;
    }
  }
  return { bounds, cover: visible / (bounds.width * bounds.height), reach };
}

/**
 * How far from its centre, as a fraction of its radius, a picture fitted in a node of `fit`'s
 * shape may reach: inside the ring, measured as `pictureExtent` measures reach.
 */
export function fitRadius(fit: ImageFit): number {
  // The ring is centred on the shape's edge; a diamond's edge is at |x| + |y| = r, and the ring's
  // inner edge half a ring's width in from it, square to the edge.
  const inner = fit.shape === "diamond" ? 1 - fit.ring / Math.SQRT2 : 1 - fit.ring / 2;
  return Math.max(inner, 0) * FIT_FILL[fit.shape];
}

/** Pixels along the longer side of the copy an image's transparent margins are found on. */
const PROBE = 128;

/**
 * Draws `image` into a new `size` x `size` canvas, laid over its node's bounding square. A picture
 * with a transparent background, such as a logo, is fitted whole inside the node's shape and ring,
 * as big as it goes, centred on its visible part. An opaque picture, such as a photo, covers the
 * node instead: cropped to the centred square of its visible part, so a transparent margin round
 * it neither leaves the node uncovered nor pushes it off centre. Null if it can't be drawn.
 */
export function renderImageLayer(
  image: HTMLImageElement,
  size: number,
  fit: ImageFit = { shape: "disc", ring: 0 },
): HTMLCanvasElement | null {
  // Everything is drawn with the whole image mapped onto a box of its shape. The image has its
  // own size (see `sizedSvg`), or the box is square.
  const natural = naturalSize(image);
  const aspect = natural ? natural[0] / natural[1] : 1;
  const pw = aspect >= 1 ? PROBE : Math.max(1, Math.round(PROBE * aspect));
  const ph = aspect >= 1 ? Math.max(1, Math.round(PROBE / aspect)) : PROBE;
  const whole = { x: 0, y: 0, width: pw, height: ph };
  const probe = canvas2d(pw, ph, { willReadFrequently: true });
  const out = canvas2d(size, size);
  if (!probe || !out) return null;
  try {
    probe[1].drawImage(image, 0, 0, pw, ph);
  } catch (_err) {
    // A broken image throws instead of drawing; its node stays a plain one.
    return null;
  }
  let extent: PictureExtent | null = null;
  try {
    extent = pictureExtent(probe[1].getImageData(0, 0, pw, ph).data, pw, ph, fit.shape);
  } catch (_err) {
    // Unreadable pixels (an image from another site without CORS): cover the node with it all.
  }
  // Probe pixels to layer pixels (k), and the probe point drawn at the layer's centre.
  let k: number;
  let cx: number;
  let cy: number;
  if (extent && extent.cover < OPAQUE_COVER && extent.reach > 0) {
    k = ((size / 2) * fitRadius(fit)) / extent.reach;
    cx = extent.bounds.x + extent.bounds.width / 2;
    cy = extent.bounds.y + extent.bounds.height / 2;
  } else {
    // An opaque picture, or one with nothing visible to centre on, covers the node.
    const crop = centredSquare(extent ? extent.bounds : whole);
    k = size / crop.width;
    cx = crop.x + crop.width / 2;
    cy = crop.y + crop.height / 2;
  }
  try {
    out[1].drawImage(image, size / 2 - cx * k, size / 2 - cy * k, pw * k, ph * k);
  } catch (_err) {
    return null;
  }
  return out[0];
}

/** CSS pixels in one of each absolute unit an SVG's width and height can be given in. */
const SVG_UNITS: Record<string, number> = {
  "": 1,
  px: 1,
  pt: 4 / 3,
  pc: 16,
  in: 96,
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  q: 96 / 101.6,
};

/** An SVG length in CSS pixels, or null for none, a relative one (such as 100%) or nonsense. */
function svgLength(value: string | undefined): number | null {
  if (value === undefined) return null;
  const m = /^\s*([+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-z]*)\s*$/i.exec(value);
  if (!m) return null;
  const unit = SVG_UNITS[m[2]!.toLowerCase()];
  const px = unit === undefined ? Number.NaN : parseFloat(m[1]!) * unit;
  return px > 0 && Number.isFinite(px) ? px : null;
}

/** Longer side given to an SVG with no size of its own. It is drawn as a vector at any size. */
const SVG_SIDE = 512;

function svgNumber(n: number): string {
  return String(Math.round(n * 1000) / 1000);
}

/**
 * `text`, an SVG document, with a width and height on its root element that keep its own shape
 * (its viewBox's). Browsers give an SVG without them a size of their own choosing, often 300 x
 * 150, and some stretch or squash it to that when drawing it into a canvas; with both set, every
 * browser draws it the same. Unchanged if it already has both; null if it has no `<svg>` root.
 */
export function sizedSvg(text: string): string | null {
  // The root's start tag, looked for with comments blanked out (same length, so indices match).
  const masked = text.replace(/<!--[\s\S]*?-->/g, (c) => " ".repeat(c.length));
  const tag = /<svg(?=[\s/>])(?:[^>"']|"[^"]*"|'[^']*')*>/i.exec(masked);
  if (!tag) return null;
  const start = tag.index;
  const end = start + tag[0].length;
  const open = text.slice(start, end);
  const attrs = new Map<string, string>();
  for (const a of open.matchAll(/([^\s=<>/"']+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs.set(a[1]!.toLowerCase(), a[2] ?? a[3] ?? "");
  }
  let width = svgLength(attrs.get("width"));
  let height = svgLength(attrs.get("height"));
  if (width !== null && height !== null) return text;
  const box = (attrs.get("viewbox") ?? "")
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const aspect =
    box.length === 4 && box.every(Number.isFinite) && box[2]! > 0 && box[3]! > 0
      ? box[2]! / box[3]!
      : null;
  if (aspect !== null) {
    if (width !== null) height = width / aspect;
    else if (height !== null) width = height * aspect;
    else {
      width = aspect >= 1 ? SVG_SIDE : SVG_SIDE * aspect;
      height = width / aspect;
    }
  } else {
    // No viewBox: the drawing is in CSS pixels, in the 300 x 150 box browsers give it.
    width = width ?? 300;
    height = height ?? 150;
  }
  const sized = open
    .replace(/\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, "")
    .replace(/^<svg/i, `<svg width="${svgNumber(width)}" height="${svgNumber(height)}"`);
  return text.slice(0, start) + sized + text.slice(end);
}

/** Whether a file fetched from `url` with media type `type` is an SVG. */
function isSvg(url: string, type: string): boolean {
  if (/svg/i.test(type)) return true;
  if (/^image\//i.test(type)) return false;
  return /\.svg$/i.test(url.split(/[?#]/)[0]!) || /^data:image\/svg/i.test(url);
}

/**
 * A URL for the image at `url` that every browser draws the same: the fetched file as a blob, an
 * SVG given its own size first (see `sizedSvg`). A blob URL is of this page's own origin, so the
 * image can be read and uploaded to WebGL; fetching it needs CORS, as drawing it from another site
 * would anyway.
 */
async function imageSource(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  if (isSvg(url, blob.type)) {
    const sized = sizedSvg(await blob.text());
    if (sized !== null) return URL.createObjectURL(new Blob([sized], { type: "image/svg+xml" }));
  }
  return URL.createObjectURL(blob);
}

function decodeImage(src: string, crossOrigin: boolean): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    if (crossOrigin) image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

// Images are shared by every graph on the page, and kept between page loads in the same session.
const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

/**
 * Loads the image at `url`, resolving to null if it fails. It is fetched (see `imageSource`); if
 * that fails, it is loaded straight from `url`, with CORS, as WebGL can only draw images it may
 * read: an image from another site that doesn't allow that fails either way.
 */
export function loadImage(url: string): Promise<HTMLImageElement | null> {
  let pending = imageCache.get(url);
  if (!pending) {
    pending = imageSource(url)
      .then(
        (src) => decodeImage(src, false),
        () => decodeImage(url, true),
      )
      .then((image) => {
        if (!image) console.warn("[Graph] Could not load the image for a node:", url);
        return image;
      });
    imageCache.set(url, pending);
  }
  return pending;
}
