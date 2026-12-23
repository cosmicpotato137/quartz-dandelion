import { afterEach, describe, expect, it, vi } from "vitest";
import { buildLabelAtlas, wrapText } from "../src/components/scripts/labels";

// One unit per character, so widths are easy to reason about.
const chars = (s: string) => Array.from(s).length;

describe("wrapText", () => {
  it("leaves text that fits, and any text when wrapping is off, on one line as it is", () => {
    expect(wrapText("My Digital Garden", 20, chars)).toEqual(["My Digital Garden"]);
    expect(wrapText("Computer Science Instructor", 0, chars)).toEqual([
      "Computer Science Instructor",
    ]);
  });

  it("breaks at spaces, no line wider than the limit", () => {
    expect(wrapText("Computer Science Instructor", 20, chars)).toEqual([
      "Computer Science",
      "Instructor",
    ]);
  });

  it("balances the lines rather than leaving one stray word at the end", () => {
    // Filling each line in turn would give "The quick brown fox jumps" and "over".
    expect(wrapText("The quick brown fox jumps over", 26, chars)).toEqual([
      "The quick brown",
      "fox jumps over",
    ]);
  });

  it("collapses runs of spaces where it breaks", () => {
    expect(wrapText("  Interactive   Incomplete Cube ", 20, chars)).toEqual([
      "Interactive",
      "Incomplete Cube",
    ]);
  });

  it("breaks a word too long for a line after hyphens, without adding spaces", () => {
    expect(wrapText("state-of-the-art-rendering", 10, chars)).toEqual([
      "state-of-",
      "the-art-",
      "rendering",
    ]);
  });

  it("breaks text without spaces between characters, evenly", () => {
    expect(wrapText("一二三四五六七八九十", 6, chars)).toEqual(["一二三四五", "六七八九十"]);
  });

  it("never splits an emoji made of several code points", () => {
    // A family emoji: three people joined by zero-width joiners, 8 UTF-16 units.
    const family = "👨‍👩‍👧";
    const units = (s: string) => s.length;
    expect(wrapText(family.repeat(3), 10, units)).toEqual([family, family, family]);
  });

  it("keeps a short word next to a long one that had to be broken", () => {
    const lines = wrapText("a Supercalifragilistic", 10, chars);
    expect(lines.join("").replace(/ /g, "")).toBe("aSupercalifragilistic");
    for (const line of lines) expect(chars(line)).toBeLessThanOrEqual(10);
  });
});

describe("buildLabelAtlas", () => {
  interface Fill {
    text: string;
    x: number;
    y: number;
  }

  function stubCanvas() {
    const fills: Fill[] = [];
    const canvas = {
      width: 0,
      height: 0,
      getContext: () => ({
        font: "",
        fillStyle: "",
        textBaseline: "",
        // 10 pixels a character at whatever size, text 12px tall (wrapped lines 12px apart).
        measureText: (s: string) => ({
          width: chars(s) * 10,
          fontBoundingBoxAscent: 9,
          fontBoundingBoxDescent: 3,
        }),
        fillText: (text: string, x: number, y: number) => fills.push({ text, x, y }),
      }),
    };
    vi.stubGlobal("document", { createElement: () => canvas });
    return fills;
  }

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("draws a long title as centred lines in one taller label", () => {
    const fills = stubCanvas();
    // Atlas scale 1: font 10px, dpr 1, maxScale 1. Lines up to 16 characters (160px).
    const atlas = buildLabelAtlas(
      ["Computer Science Instructor", "Hi"],
      10,
      "sans-serif",
      1,
      4096,
      1,
      160,
    );
    const [long, short] = atlas.rects;
    expect(long!.w).toBe(160);
    expect(long!.h).toBe(24);
    expect(short!.w).toBe(20);
    expect(short!.h).toBe(12);

    const lines = fills.filter((f) => f.text !== "Hi");
    expect(lines.map((f) => f.text)).toEqual(["Computer Science", "Instructor"]);
    // The second line is 60px narrower, so it starts 30px in, one line lower.
    expect(lines[1]!.x - lines[0]!.x).toBe(30);
    expect(lines[1]!.y - lines[0]!.y).toBe(12);
  });

  it("keeps every label on one line without a line width", () => {
    const fills = stubCanvas();
    const atlas = buildLabelAtlas(["Computer Science Instructor"], 10, "sans-serif", 1, 4096, 1);
    expect(fills.map((f) => f.text)).toEqual(["Computer Science Instructor"]);
    expect(atlas.rects[0]!.w).toBe(270);
    expect(atlas.rects[0]!.h).toBe(12);
  });
});
