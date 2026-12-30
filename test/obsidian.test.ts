import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { resolveGraphOptions } from "../src/components/Graph";
import {
  defaultDisplayOptions,
  defaultForceOptions,
  displayRanges,
  forceRanges,
  globalDisplayOptions,
  globalForceOptions,
  nodeRadius,
  repelStrength,
  sliderToStrength,
  textAlpha,
} from "../src/components/scripts/obsidian";

describe("Obsidian force mapping", () => {
  it("maps the centre and link sliders exponentially from 0 to 1", () => {
    expect(sliderToStrength(0)).toBe(0);
    expect(sliderToStrength(1)).toBeCloseTo(1);
    // Obsidian's default centre force slider position.
    expect(sliderToStrength(0.518713248970312)).toBeCloseTo(0.1);
    expect(sliderToStrength(0.25)).toBeLessThan(sliderToStrength(0.75));
  });

  it("clamps slider positions outside 0 to 1", () => {
    expect(sliderToStrength(-1)).toBe(0);
    expect(sliderToStrength(2)).toBeCloseTo(1);
  });

  it("cubes the repel force, with a floor of 1", () => {
    expect(repelStrength(10)).toBe(-1000);
    expect(repelStrength(20)).toBe(-8000);
    expect(repelStrength(0.5)).toBe(-1);
    expect(repelStrength(0)).toBe(-1);
  });
});

describe("Obsidian display mapping", () => {
  it("sizes nodes by link count between 8 and 30", () => {
    expect(nodeRadius(0, 1)).toBe(6);
    expect(nodeRadius(1, 1)).toBe(9);
    expect(nodeRadius(4, 1)).toBe(12);
    expect(nodeRadius(16, 1)).toBe(18);
    expect(nodeRadius(1000, 1)).toBe(40);
    expect(nodeRadius(16, 2)).toBe(36);
    // Every extra link makes a node bigger until the cap.
    for (let w = 0; w < 100; w++) expect(nodeRadius(w + 1, 1)).toBeGreaterThan(nodeRadius(w, 1));
  });

  it("fades labels in over the octave of zoom below the threshold", () => {
    expect(textAlpha(1, 0)).toBe(1);
    expect(textAlpha(0.5, 0)).toBe(0);
    expect(textAlpha(Math.SQRT1_2, 0)).toBeCloseTo(0.5);
    expect(textAlpha(0.25, -2)).toBe(1);
    expect(textAlpha(4, 3)).toBe(0);
  });
});

describe("package.json defaultOptions", () => {
  const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const defaults = manifest.quartz.defaultOptions;

  it("lists the same display and force defaults", () => {
    expect(defaults.localGraph.display).toEqual(defaultDisplayOptions);
    expect(defaults.localGraph.forces).toEqual(defaultForceOptions);
    expect(defaults.globalGraph.display).toEqual(globalDisplayOptions);
    expect(defaults.globalGraph.forces).toEqual(globalForceOptions);
  });

  it("lists every default the plugin has, and no other options", () => {
    expect(defaults).toEqual(resolveGraphOptions());
  });
});

describe("option ranges", () => {
  it("hold every number option's default", () => {
    for (const [display, forces] of [
      [defaultDisplayOptions, defaultForceOptions],
      [globalDisplayOptions, globalForceOptions],
    ] as const) {
      for (const [key, [lo, hi]] of Object.entries(displayRanges)) {
        const value = display[key as keyof typeof display] as number;
        expect(value, key).toBeGreaterThanOrEqual(lo);
        expect(value, key).toBeLessThanOrEqual(hi);
      }
      for (const [key, [lo, hi]] of Object.entries(forceRanges)) {
        const value = forces[key as keyof typeof forces];
        expect(value, key).toBeGreaterThanOrEqual(lo);
        expect(value, key).toBeLessThanOrEqual(hi);
      }
    }
  });

  it("cover every number option", () => {
    const numbers = (o: object) =>
      Object.keys(o)
        .filter((k) => typeof o[k as keyof typeof o] === "number")
        .sort();
    expect(Object.keys(displayRanges).sort()).toEqual(numbers(defaultDisplayOptions));
    expect(Object.keys(forceRanges).sort()).toEqual(numbers(defaultForceOptions));
  });
});
