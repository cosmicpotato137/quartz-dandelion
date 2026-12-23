// Labels are rasterised once into a single texture atlas, so every label is one textured quad and
// all of them draw in one call. The text is white; the shader tints it with the theme colour.

import { clamp } from "./math";
import type { LabelRect } from "./scene";

export interface ShelfPacking {
  x: number[];
  y: number[];
  width: number;
  height: number;
}

/**
 * Packs boxes into rows ("shelves") no wider than `maxWidth`, tallest first so rows waste little
 * height. Returns each box's top-left corner in the input order, and the packed size.
 */
export function packShelves(widths: number[], heights: number[], maxWidth: number): ShelfPacking {
  const order = widths.map((_w, i) => i).sort((a, b) => (heights[b] ?? 0) - (heights[a] ?? 0));
  const x = new Array<number>(widths.length).fill(0);
  const y = new Array<number>(widths.length).fill(0);
  let cursorX = 0;
  let shelfY = 0;
  let shelfHeight = 0;
  let width = 0;
  for (const i of order) {
    const w = widths[i] ?? 0;
    const h = heights[i] ?? 0;
    if (cursorX > 0 && cursorX + w > maxWidth) {
      shelfY += shelfHeight;
      cursorX = 0;
      shelfHeight = 0;
    }
    x[i] = cursorX;
    y[i] = shelfY;
    cursorX += w;
    shelfHeight = Math.max(shelfHeight, h);
    width = Math.max(width, cursorX);
  }
  return { x, y, width, height: shelfY + shelfHeight };
}

// Where a word too wide for a line by itself may break: after any run of these characters.
const WORD_PARTS = /[^-‐–—/\\_.:+&]+[-‐–—/\\_.:+&]*|[-‐–—/\\_.:+&]+/g;

/** A piece of text wrapping never breaks, with a space before it unless it continues a word. */
interface Piece {
  text: string;
  width: number;
  spaced: boolean;
}

/** User-perceived characters, so an emoji or accented letter is never split. */
function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segments = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text);
    return Array.from(segments, (s) => s.segment);
  }
  return Array.from(text);
}

/** Greedily fills lines no wider than `limit`; a piece wider than that gets a line to itself. */
function fillLines(pieces: Piece[], limit: number, space: number): Piece[][] {
  const lines: Piece[][] = [];
  let line: Piece[] = [];
  let width = 0;
  for (const p of pieces) {
    const added = line.length > 0 && p.spaced ? space + p.width : p.width;
    if (line.length > 0 && width + added > limit) {
      lines.push(line);
      line = [p];
      width = p.width;
    } else {
      line.push(p);
      width += added;
    }
  }
  if (line.length > 0) lines.push(line);
  return lines;
}

/**
 * Splits `text` into lines no wider than `maxWidth`, as `measure` measures them. Lines break at
 * spaces, and inside a word only when the word is too wide for a line by itself: after a hyphen,
 * slash, underscore or dot if it has one, otherwise between any two characters (so text without
 * spaces, such as Chinese or Japanese, wraps too). The lines are balanced: as narrow as they can
 * be without taking another line, so a centred title doesn't end on one stray word. Text that
 * fits, and any text when `maxWidth` is 0 or less, is one line, unchanged.
 */
export function wrapText(text: string, maxWidth: number, measure: (s: string) => number): string[] {
  if (!(maxWidth > 0) || measure(text) <= maxWidth) return [text];
  const pieces: Piece[] = [];
  for (const word of text.split(/\s+/)) {
    if (word === "") continue;
    const parts: string[] = [];
    if (measure(word) <= maxWidth) parts.push(word);
    else {
      for (const part of word.match(WORD_PARTS) ?? [word]) {
        if (measure(part) <= maxWidth) parts.push(part);
        else parts.push(...graphemes(part));
      }
    }
    parts.forEach((part, i) => pieces.push({ text: part, width: measure(part), spaced: i === 0 }));
  }
  if (pieces.length === 0) return [text];

  // Widths add up piece by piece (ignoring kerning across them), so trying a width is cheap.
  const space = measure(" ");
  let best = fillLines(pieces, maxWidth, space);
  if (best.length > 1) {
    // The narrowest width that still fits in as many lines: no line can be narrower than its
    // widest piece, nor all of them narrower than an even share of the text.
    let total = 0;
    let widest = 0;
    for (const p of pieces) {
      total += p.width;
      widest = Math.max(widest, p.width);
    }
    let lo = Math.max(widest, total / best.length);
    let hi = maxWidth;
    for (let i = 0; i < 20 && hi - lo > 0.25; i++) {
      const mid = (lo + hi) / 2;
      const lines = fillLines(pieces, mid, space);
      if (lines.length <= best.length) {
        best = lines;
        hi = mid;
      } else {
        lo = mid;
      }
    }
  }
  return best.map((line) =>
    line.map((p, i) => (i > 0 && p.spaced ? " " + p.text : p.text)).join(""),
  );
}

export interface LabelAtlas {
  canvas: HTMLCanvasElement;
  /** One rect per input text, in the same order. */
  rects: LabelRect[];
}

// Empty space around each label so mipmapped sampling never bleeds in a neighbour.
const PAD = 4;

/**
 * Rasterises `texts` at `fontPx` CSS pixels into one canvas no bigger than `maxSize` square. Text is
 * drawn at device resolution times `maxScale` (the most a label is ever enlarged), up to 4x, so it
 * stays sharp when magnified, and at less when that would not fit. A text wider than `lineWidth`
 * CSS pixels is wrapped onto lines no wider than that (see `wrapText`), each centred in its label;
 * 0 keeps every label on one line.
 */
export function buildLabelAtlas(
  texts: string[],
  fontPx: number,
  family: string,
  dpr: number,
  maxSize: number,
  maxScale = 2,
  lineWidth = 0,
): LabelAtlas {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable for graph labels");

  let scale = Math.min(4, Math.max(1, maxScale) * Math.max(dpr, 1));
  // Text widths grow in step with the font size, so the lines found at the first size hold at
  // every smaller one the atlas may fall back to.
  let lines: string[][] | null = null;
  for (;;) {
    const px = fontPx * scale;
    ctx.font = `${px}px ${family}`;
    const metrics = ctx.measureText("Mg");
    const ascent = metrics.fontBoundingBoxAscent || px * 0.8;
    const descent = metrics.fontBoundingBoxDescent || px * 0.25;
    const textHeight = Math.ceil(ascent + descent);
    // Wrapped lines sit closer together than the font's full box height, so they read as one label.
    const lineStep = Math.min(textHeight, Math.ceil(px * 1.2));
    const measure = (s: string) => ctx.measureText(s).width;
    lines ??= texts.map((t) => wrapText(t, lineWidth * scale, measure));
    const lineWidths = lines.map((ls) => ls.map((l) => Math.ceil(measure(l))));
    const textWidths = lineWidths.map((ws) => Math.max(0, ...ws));
    const textHeights = lines.map((ls) => textHeight + (ls.length - 1) * lineStep);
    const packing = packShelves(
      textWidths.map((w) => w + 2 * PAD),
      textHeights.map((h) => h + 2 * PAD),
      maxSize,
    );

    if ((packing.width > maxSize || packing.height > maxSize) && scale > 0.25) {
      scale *= 0.75;
      continue;
    }

    // Resizing a canvas resets its context state, so set the font again afterwards.
    canvas.width = clamp(packing.width, 1, maxSize);
    canvas.height = clamp(packing.height, 1, maxSize);
    ctx.font = `${px}px ${family}`;
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "alphabetic";
    const rects: LabelRect[] = lines.map((ls, i) => {
      const x = (packing.x[i] ?? 0) + PAD;
      const y = (packing.y[i] ?? 0) + PAD;
      const w = textWidths[i] ?? 0;
      const h = textHeights[i] ?? 0;
      ls.forEach((line, j) => {
        // Centred on whole pixels, so the text stays as crisp as a single line.
        const indent = Math.round((w - (lineWidths[i]?.[j] ?? w)) / 2);
        ctx.fillText(line, x + indent, y + j * lineStep + ascent);
      });
      return {
        u0: x / canvas.width,
        v0: y / canvas.height,
        u1: (x + w) / canvas.width,
        v1: (y + h) / canvas.height,
        w: w / scale,
        h: h / scale,
      };
    });
    return { canvas, rects };
  }
}
