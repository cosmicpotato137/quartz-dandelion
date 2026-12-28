import { describe, expect, it } from "vitest";
import { mixRgb, parseRgb, type RGB } from "../src/components/scripts/color";
import { packShelves } from "../src/components/scripts/labels";
import {
  boundsForce,
  buildGraphModel,
  centreForce,
  createSimulation,
  focusGroups,
  groupedLinkStrengths,
  partitionedForce,
  pulledLinkDistance,
  planRings,
  ringForce,
  ringSlots,
  settleFactor,
  settleForce,
  type ContentDetails,
  type GraphLink,
  type GraphNode,
} from "../src/components/scripts/layout";
import {
  clampCentre,
  distanceOutside,
  focusKeepFraction,
  keepBox,
  labelClipFeather,
  labelRange,
  lensStrength,
  project,
  shiftAlong,
  unproject,
  visibility,
  type Lens,
} from "../src/components/scripts/lens";
import {
  ARROW_STRIDE,
  BACKGROUND,
  BASE_BLEND_PX,
  CELL_STRIDE,
  CELL_TINT,
  DARK_THEME_WALL,
  DEFAULT_CELL_PX,
  DIM_FADE,
  FIELD_STRIDE,
  HIGHLIGHT,
  InstanceBuffer,
  LABEL_STRIDE,
  NODE_STRIDE,
  RECEDING,
  SHAPE_DISC,
  applyHover,
  activeLinkDistance,
  approach,
  buildScene,
  fieldBounds,
  layerOpacities,
  distanceToSegment,
  hitTest,
  hoverTarget,
  labelScale,
  layoutNodeScale,
  popScale,
  projectNodes,
  pullWeights,
  stepHighlight,
  type RenderLink,
  type RenderNode,
  type SceneInput,
  type SceneOptions,
  wallTint,
} from "../src/components/scripts/scene";

const black: RGB = [0, 0, 0];
const white: RGB = [1, 1, 1];
const red: RGB = [1, 0, 0];
const blue: RGB = [0, 0, 1];
const palette = {
  gray: [0.4, 0.4, 0.4] as RGB,
  lightgray: [0.8, 0.8, 0.8] as RGB,
  light: white,
  dark: black,
};

function content(entries: Record<string, ContentDetails>) {
  return new Map(Object.entries(entries));
}

describe("colours", () => {
  it("parses computed CSS colours", () => {
    expect(parseRgb("rgb(255, 0, 51)")).toEqual([1, 0, 0.2]);
    expect(parseRgb("rgba(0, 255, 0, 0.5)")).toEqual([0, 1, 0]);
    expect(parseRgb("rgb(255 255 255)")).toEqual([1, 1, 1]);
    expect(parseRgb("#f00")).toEqual([1, 0, 0]);
    expect(parseRgb("#336699")).toEqual([0.2, 0.4, 0.6]);
    expect(parseRgb("not a colour", blue)).toEqual(blue);
  });

  it("mixes colours linearly", () => {
    expect(mixRgb(black, [1, 0.5, 1], 0.5)).toEqual([0.5, 0.25, 0.5]);
  });
});

describe("buildGraphModel", () => {
  const data = content({
    a: { title: "A", links: ["b", "c", "missing"], tags: ["t"] },
    b: { title: "B", links: ["a"] },
    c: { title: "C", links: ["d"] },
    d: { title: "D" },
  });

  it("keeps the whole graph at depth -1, with tags and external links", () => {
    const model = buildGraphModel({
      data,
      externalLinks: { d: [{ url: "https://example.com", text: "Example" }] },
      slug: "a",
      depth: -1,
      showTags: true,
      removeTags: [],
      nodeSize: 1,
    });
    const ids = model.nodes.map((n) => n.id).sort();
    expect(ids).toEqual(["a", "b", "c", "d", "https://example.com", "tags/t"]);
    const tag = model.nodes.find((n) => n.id === "tags/t")!;
    expect(tag.tag).toBe(true);
    expect(tag.text).toBe("#t");
    const ext = model.nodes.find((n) => n.external)!;
    expect(ext.text).toBe("Example");
    // a -> b, b -> a, a -> c, a -> tag, c -> d, d -> external
    expect(model.links).toHaveLength(6);
    expect(model.linkKeys.has("b\na")).toBe(true);
  });

  it("limits nodes to the link depth around the current page", () => {
    const model = buildGraphModel({
      data,
      externalLinks: {},
      slug: "b",
      depth: 1,
      showTags: false,
      removeTags: [],
      nodeSize: 1,
    });
    expect(model.nodes.map((n) => n.id).sort()).toEqual(["a", "b"]);
    expect(model.links).toHaveLength(2);
  });

  it("sizes nodes by every link they have, including ones out of view", () => {
    const model = buildGraphModel({
      data,
      externalLinks: {},
      slug: "b",
      depth: 1,
      showTags: true,
      removeTags: [],
      nodeSize: 1,
    });
    const a = model.nodes.find((n) => n.id === "a")!;
    const b = model.nodes.find((n) => n.id === "b")!;
    expect(a.radius).toBeGreaterThan(b.radius);
  });

  it("leaves out tag nodes and their links, and resizes nodes, when tags are hidden", () => {
    const input = {
      data,
      externalLinks: {},
      slug: "a",
      depth: -1,
      removeTags: [],
      nodeSize: 1,
    };
    const withTags = buildGraphModel({ ...input, showTags: true });
    const withoutTags = buildGraphModel({ ...input, showTags: false });
    expect(withoutTags.nodes.some((n) => n.tag)).toBe(false);
    expect(withoutTags.nodes.map((n) => n.id).sort()).toEqual(["a", "b", "c", "d"]);
    expect(withoutTags.links).toHaveLength(withTags.links.length - 1);
    expect(withoutTags.linkKeys.has("a\ntags/t")).toBe(false);
    const radius = (model: typeof withTags) => model.nodes.find((n) => n.id === "a")!.radius;
    expect(radius(withoutTags)).toBeLessThan(radius(withTags));
  });

  it("removes tag pages and links to them entirely when tags are hidden", () => {
    // Tag pages written as content, linked from page text, and the tag index.
    const withPages = content({
      a: { title: "A", links: ["b", "tags/t"], tags: ["t"] },
      b: { title: "B", links: ["tags/index"] },
      "tags/t": { title: "t", links: ["a"] },
      // Keys are simplified slugs, so the tag index is "tags/".
      "tags/": { title: "Tags" },
    });
    const input = {
      data: withPages,
      externalLinks: {},
      slug: "a",
      depth: -1,
      showTags: true,
      removeTags: [],
      nodeSize: 1,
    };
    const shown = buildGraphModel(input);
    expect(shown.nodes.some((n) => n.tag)).toBe(true);
    const hidden = buildGraphModel({ ...input, hideTags: true });
    expect(hidden.nodes.map((n) => n.id).sort()).toEqual(["a", "b"]);
    expect(hidden.links.map((l) => l.source.id + ">" + l.target.id)).toEqual(["a>b"]);
    // Tag pages don't bridge the neighbourhood either.
    const local = buildGraphModel({ ...input, slug: "b", depth: 2, hideTags: true });
    expect(local.nodes.map((n) => n.id).sort()).toEqual(["a", "b"]);
    // Showing a tag page itself keeps it.
    const onTag = buildGraphModel({ ...input, slug: "tags/t", depth: 1, hideTags: true });
    expect(onTag.nodes.map((n) => n.id).sort()).toEqual(["a", "tags/t"]);
  });

  describe("on a tag page", () => {
    // Tag pages Quartz makes itself aren't in the content index.
    const tagged = content({
      a: { title: "A", links: ["b"], tags: ["t", "x/y"] },
      b: { title: "B", tags: ["x"] },
      c: { title: "C", tags: ["x/y/z"] },
      d: { title: "D", links: ["a"] },
    });
    const input = {
      data: tagged,
      externalLinks: {},
      depth: 1,
      showTags: false,
      removeTags: [],
      nodeSize: 1,
    };
    const ids = (model: ReturnType<typeof buildGraphModel>) => model.nodes.map((n) => n.id).sort();
    const links = (model: ReturnType<typeof buildGraphModel>) =>
      model.links.map((l) => l.source.id + ">" + l.target.id).sort();

    it("links the tag to the pages tagged with it, with tags off or hidden", () => {
      for (const options of [{}, { showTags: true, hideTags: true }]) {
        const model = buildGraphModel({ ...input, ...options, slug: "tags/t" });
        expect(ids(model)).toEqual(["a", "tags/t"]);
        expect(links(model)).toEqual(["a>tags/t"]);
        const tag = model.nodes.find((n) => n.id === "tags/t")!;
        expect(tag.tag).toBe(true);
        expect(tag.text).toBe("#t");
      }
    });

    it("lists pages under a tag nested in it, as its tag page does", () => {
      expect(ids(buildGraphModel({ ...input, slug: "tags/x" }))).toEqual(["a", "b", "c", "tags/x"]);
      expect(ids(buildGraphModel({ ...input, slug: "tags/x/y" }))).toEqual(["a", "c", "tags/x/y"]);
    });

    it("keeps a removed tag on its own page", () => {
      const model = buildGraphModel({
        ...input,
        showTags: true,
        removeTags: ["t"],
        slug: "tags/t",
      });
      expect(ids(model)).toEqual(["a", "tags/t"]);
    });

    it("shows the other tags with tags on, and goes on through their pages", () => {
      const model = buildGraphModel({ ...input, showTags: true, slug: "tags/t", depth: 2 });
      expect(ids(model)).toEqual(["a", "b", "d", "tags/t", "tags/x/y"]);
    });

    it("links the tag index to every tag", () => {
      const model = buildGraphModel({ ...input, slug: "tags/", removeTags: ["x"] });
      expect(ids(model)).toEqual(["tags/", "tags/t", "tags/x/y", "tags/x/y/z"]);
      expect(model.nodes.find((n) => n.id === "tags/")!.text).toBe("Tags");
    });

    it("is in the whole graph even when tags are off", () => {
      const model = buildGraphModel({ ...input, slug: "tags/x", depth: -1 });
      expect(ids(model)).toEqual(["a", "b", "c", "d", "tags/x"]);
      expect(model.nodes.filter((n) => n.tag).map((n) => n.id)).toEqual(["tags/x"]);
      const index = buildGraphModel({ ...input, slug: "tags/", depth: -1 });
      expect(ids(index)).toContain("tags/t");
      expect(ids(index)).toContain("tags/");
    });

    it("leaves other pages' graphs as they were", () => {
      const model = buildGraphModel({ ...input, slug: "a", depth: -1 });
      expect(model.nodes.some((n) => n.tag)).toBe(false);
    });
  });
});

function renderNode(id: string, x: number, y: number, color: RGB, radius = 10): RenderNode {
  return {
    sim: { id, x, y, radius },
    // Already projected: tests place nodes directly in screen pixels at scale 1.
    screen: { x, y, scale: 1, visibility: 1, labelRange: 1 },
    shape: SHAPE_DISC,
    fill: color,
    stroke: color,
    strokeFactor: 0,
    label: { u0: 0, v0: 0, u1: 0.5, v1: 0.1, w: 40, h: 12 },
    active: false,
  };
}

function setup(options: Partial<SceneOptions> = {}): SceneInput {
  const a = renderNode("a", 0, 0, red);
  const b = renderNode("b", 100, 0, blue, 20);
  const c = renderNode("c", 0, 100, red);
  const links: RenderLink[] = [
    { source: a, target: b, drawLine: true, active: false },
    { source: b, target: a, drawLine: false, active: false },
    { source: b, target: c, drawLine: true, active: false },
  ];
  return {
    nodes: [a, b, c],
    links,
    hoveredId: null,
    options: {
      organic: true,
      organicBlend: 1,
      organicGlow: 0.25,
      linkThickness: 1,
      arrows: false,
      textFadeThreshold: 0,
      focusOnHover: true,
      ...options,
    },
    palette,
  };
}

describe("buildScene", () => {
  const bg = (scene: ReturnType<typeof buildScene>) => scene.layers[BACKGROUND];
  const hl = (scene: ReturnType<typeof buildScene>) => scene.layers[HIGHLIGHT];

  it("puts nodes and drawn links into the membrane field when organic", () => {
    const scene = buildScene(setup());
    expect(scene.membrane).not.toBeNull();
    // Nothing is hovered, so everything is in the background layer.
    expect(bg(scene).field.count).toBe(3 + 2);
    expect(bg(scene).lines.count).toBe(0);
    expect(bg(scene).nodes.count).toBe(3);
    expect(hl(scene).field.count + hl(scene).nodes.count).toBe(0);
    expect(scene.labels.count).toBe(3);

    const f = bg(scene).field.data;
    expect(Array.from(f.subarray(7, 10))).toEqual(red);
    // First edge record starts after the three nodes: a -> b, in one solid link colour.
    const o = 3 * FIELD_STRIDE;
    expect(f[o]).toBe(1);
    expect(Array.from(f.subarray(o + 1, o + 5))).toEqual([0, 0, 100, 0]);
    expect(Array.from(f.subarray(o + 7, o + 10))).toEqual(palette.lightgray.map(Math.fround));
    expect(Array.from(f.subarray(o + 10, o + 12))).toEqual([1, 1]);
  });

  it("gives the highlight its own membrane, drawn over the background", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "c");
    input.hoveredId = "c";
    const scene = buildScene(input);
    // a and a -> b in the background; b, c and b -> c highlighted, the hovered c last.
    expect(bg(scene).field.count).toBe(1 + 1);
    expect(hl(scene).field.count).toBe(2 + 1);
    expect(bg(scene).nodes.count).toBe(1);
    expect(hl(scene).nodes.count).toBe(2);
    // Only the background has a halo.
    expect([bg(scene).glow, hl(scene).glow]).toEqual([0.25, 0]);
    expect(Array.from(hl(scene).nodes.data.subarray(NODE_STRIDE, NODE_STRIDE + 2))).toEqual([
      0, 100,
    ]);
    const link = (data: Float32Array, i: number) => Array.from(data.subarray(i + 7, i + 10));
    // Links are one solid colour each: grey when highlighted, faded light grey otherwise.
    expect(link(hl(scene).field.data, 2 * FIELD_STRIDE)).toEqual(palette.gray.map(Math.fround));
    expect(link(bg(scene).field.data, FIELD_STRIDE)).toEqual(
      mixRgb(palette.lightgray, palette.light, DIM_FADE).map(Math.fround),
    );
  });

  it("keeps effect sizes fixed in pixels however big the lens makes nodes", () => {
    const small = setup();
    const big = setup();
    for (const n of big.nodes) n.screen.scale = 3;
    const a = buildScene(small);
    const b = buildScene(big);
    expect(b.membrane).toEqual(a.membrane);
    expect(a.membrane!.blend).toBe(BASE_BLEND_PX);
    // Nodes themselves do grow.
    expect(bg(b).nodes.data[2]).toBe(3 * bg(a).nodes.data[2]!);
  });

  it("draws plain, solid lines, highlighted ones in their own layer, when not organic", () => {
    const input = setup({ organic: false });
    applyHover(input.nodes, input.links, "c");
    input.hoveredId = "c";
    const scene = buildScene(input);
    expect(scene.membrane).toBeNull();
    expect(bg(scene).field.count + hl(scene).field.count).toBe(0);
    expect(bg(scene).lines.count).toBe(1);
    expect(hl(scene).lines.count).toBe(1);
    // a -> b is dimmed by fading its colour, not its opacity, so crossing lines don't blend.
    const dimmed = bg(scene).lines.data;
    expect(Array.from(dimmed.subarray(4, 7))).toEqual(
      mixRgb(palette.lightgray, palette.light, DIM_FADE).map(Math.fround),
    );
    expect(dimmed[7]).toBe(1);
    // b -> c is highlighted.
    const lit = hl(scene).lines.data;
    expect(Array.from(lit.subarray(0, 4))).toEqual([100, 0, 0, 100]);
    expect(Array.from(lit.subarray(4, 8))).toEqual([...palette.gray.map(Math.fround), 1]);
    expect(scene.lineHalfWidth).toBe(0.5);
    // With no hover, every line is plain light grey.
    applyHover(input.nodes, input.links, null);
    input.hoveredId = null;
    buildScene(input, scene);
    expect(bg(scene).lines.count).toBe(2);
    expect(hl(scene).lines.count).toBe(0);
    expect(Array.from(bg(scene).lines.data.subarray(4, 8))).toEqual([
      ...palette.lightgray.map(Math.fround),
      1,
    ]);
  });

  it("adds an arrow per link, tipped on the target's edge", () => {
    const scene = buildScene(setup({ arrows: true }));
    const arrows = bg(scene).arrows;
    expect(arrows.count).toBe(3);
    const d = arrows.data;
    // a -> b: tip is b's radius (plus a pixel) short of b's centre, pointing along +x.
    expect(d[0]).toBeCloseTo(100 - 20 - 1);
    expect(d[1]).toBeCloseTo(0);
    expect(d[2]).toBeCloseTo(1);
    expect(d[3]).toBeCloseTo(0);
    expect(arrows.count * ARROW_STRIDE).toBeLessThanOrEqual(d.length);
  });

  it("dims unrelated nodes and labels only the hovered node and its links", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const scene = buildScene(input);
    // c is dimmed: faded towards the background but opaque, and under the highlight.
    const dimmed = bg(scene).nodes;
    expect(dimmed.count).toBe(1);
    expect(Array.from(dimmed.data.subarray(0, 2))).toEqual([0, 100]);
    const faded = mixRgb(red, palette.light, DIM_FADE).map(Math.fround);
    expect(Array.from(dimmed.data.subarray(4, 10))).toEqual([...faded, ...faded]);
    expect(dimmed.data[11]).toBe(1);
    // b, then the hovered a on top, both in their own colours.
    const lit = hl(scene).nodes;
    expect(lit.count).toBe(2);
    expect([lit.data[0], lit.data[NODE_STRIDE]]).toEqual([100, 0]);
    expect(Array.from(lit.data.subarray(NODE_STRIDE + 4, NODE_STRIDE + 7))).toEqual(red);
    expect([lit.data[11], lit.data[NODE_STRIDE + 11]]).toEqual([1, 1]);
    // Only b and a have labels, with the hovered label drawn last at full opacity.
    expect(scene.labels.count).toBe(2);
    expect(scene.labels.data[LABEL_STRIDE + 8]).toBe(1);
    const lastLabel = (scene.labels.count - 1) * LABEL_STRIDE;
    expect(scene.labels.data[lastLabel + 8]).toBe(1);
    // Centred under a.
    expect(scene.labels.data[lastLabel]).toBeCloseTo(-20);
  });

  it("shows connected labels at full opacity, even when node fading would hide them", () => {
    const input = setup({ focusOnHover: false, textFadeThreshold: 3 });
    for (const n of input.nodes) {
      n.screen.scale = 0.1;
      n.screen.visibility = 0;
    }
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const scene = buildScene(input);
    expect(scene.labels.count).toBe(2);
    expect(Array.from(scene.labels.view()).filter((_v, i) => i % LABEL_STRIDE === 8)).toEqual([
      1, 1,
    ]);
    // Connected labels remain at a readable size as well as fully opaque.
    expect(scene.labels.data[3]).toBe(12);
  });

  it("fades connected labels with their nodes when asked to (the scroll lens's spread)", () => {
    const input = setup({ focusOnHover: false });
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    input.fadeHiddenLabels = true;
    // b, a's neighbour, is half hidden by the lens; a is in full view.
    input.nodes[1]!.screen.visibility = 0.5;
    const alphas = (scene: ReturnType<typeof buildScene>) =>
      Array.from(scene.labels.view()).filter((_v, i) => i % LABEL_STRIDE === 8);
    expect(alphas(buildScene(input)).sort()).toEqual([0.5, 1]);
    // Out of sight: no label left behind.
    input.nodes[1]!.screen.visibility = 0;
    expect(alphas(buildScene(input))).toEqual([1]);
  });

  it("never labels a node outside the label radius, hovered or not", () => {
    const input = setup();
    input.nodes[1]!.screen.labelRange = 0; // b, a's neighbour, is out of range
    input.nodes[0]!.screen.labelRange = 0.5;
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const scene = buildScene(input);
    // Only the hovered a is labelled, fading with its distance from the lens centre.
    expect(scene.labels.count).toBe(1);
    expect(scene.labels.data[8]).toBe(0.5);
    input.nodes[0]!.screen.labelRange = 0;
    expect(buildScene(input, scene).labels.count).toBe(0);
    applyHover(input.nodes, input.links, null);
    input.hoveredId = null;
    for (const n of input.nodes) n.screen.labelRange = 0;
    expect(buildScene(input, scene).labels.count).toBe(0);
  });

  it("fades every label, hovered or not, by the label opacity", () => {
    const input = setup();
    const full = buildScene(input);
    const alphas = (scene: ReturnType<typeof buildScene>) =>
      Array.from(scene.labels.view()).filter((_v, i) => i % LABEL_STRIDE === 8);
    const plain = alphas(full);
    expect(plain.length).toBeGreaterThan(0);
    input.labelOpacity = 0.5;
    expect(alphas(buildScene(input))).toEqual(plain.map((a) => a * 0.5));
    // None at all with the opacity at 0, even the hovered node's neighbourhood; nodes still draw.
    input.labelOpacity = 0;
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const hidden = buildScene(input);
    expect(hidden.labels.count).toBe(0);
    expect(bg(hidden).nodes.count + hl(hidden).nodes.count).toBe(input.nodes.length);
    input.labelOpacity = 1;
    expect(buildScene(input).labels.count).toBe(2);
  });

  it("draws a pinned label whatever the label opacity, hover and lens say", () => {
    const input = setup();
    const a = input.nodes[0]!;
    a.screen.scale = 0.25; // shrunk away from the lens: no plain label at threshold 0
    a.screen.labelRange = 0;
    input.labelOpacity = 0;
    // b is hovered, so a, its neighbour, is highlighted.
    applyHover(input.nodes, input.links, "b");
    input.hoveredId = "b";
    expect(buildScene(input).labels.count).toBe(0);
    a.labelPin = 1;
    const pinned = buildScene(input);
    expect(pinned.labels.count).toBe(1);
    // Fully opaque (negative: the clip doesn't cut it off), and at least its plain size (12px
    // high), though the node is drawn small.
    expect(pinned.labels.data[8]).toBe(-1);
    expect(pinned.labels.data[3]).toBe(12);
    // Not even a clip circle far away from it hides it.
    input.labelClip = { x: 500, y: 500, radius: 50 };
    const clipped = buildScene(input);
    expect(clipped.labels.count).toBe(1);
    expect(clipped.labels.data[8]).toBe(-1);
    // It fades with the node itself, and with the pin.
    a.screen.visibility = 0.5;
    expect(buildScene(input).labels.data[8]).toBe(-0.5);
    a.labelPin = 0.5;
    expect(buildScene(input).labels.data[8]).toBe(-0.25);
    a.screen.visibility = 0;
    expect(buildScene(input).labels.count).toBe(0);
  });

  it("hides a pinned label while its node is in the background of a hover", () => {
    const input = setup();
    const a = input.nodes[0]!;
    a.labelPin = 1;
    input.labelOpacity = 0;
    const pinAlpha = () => {
      const scene = buildScene(input);
      return scene.labels.count === 0 ? 0 : -scene.labels.data[8]!;
    };
    expect(pinAlpha()).toBe(1);
    // c is hovered: its neighbourhood is b and c, so a is in the background, and its label fades
    // out as far as the hover has faded in.
    applyHover(input.nodes, input.links, "c");
    input.hoveredId = "c";
    expect(pinAlpha()).toBe(0);
    input.hoverAmount = 0.25;
    expect(pinAlpha()).toBeCloseTo(0.75);
    // Highlighted itself, by its own hover or a neighbour's, it shows in full.
    input.hoverAmount = 1;
    for (const id of ["a", "b"]) {
      applyHover(input.nodes, input.links, id);
      input.hoveredId = id;
      expect(pinAlpha()).toBe(1);
    }
    // Fading into the highlight, it fades back in.
    applyHover(input.nodes, input.links, "c");
    input.hoveredId = "c";
    a.highlight = 0.5;
    expect(pinAlpha()).toBeCloseTo(0.5);
  });

  it("hands the renderer a circle to cut label text off at", () => {
    const input = setup();
    expect(buildScene(input).labelClip).toEqual([0, 0, 0]);
    input.labelClip = { x: 40, y: 30, radius: 160 };
    const scene = buildScene(input);
    expect(scene.labelClip).toEqual([40, 30, 160]);
    input.labelClip = { x: 40, y: 30, radius: 0 };
    expect(buildScene(input, scene).labelClip).toEqual([0, 0, 0]);
    // A label placed wholly outside the circle isn't drawn, even if its node is inside it: a's
    // label sits below it, from y = 15 down.
    input.labelClip = { x: 0, y: -40, radius: 50 };
    expect(buildScene(input, scene).labels.count).toBe(0);
    input.labelClip = { x: 0, y: -40, radius: 60 };
    expect(buildScene(input, scene).labels.count).toBe(1);
    expect(labelClipFeather(160)).toBe(16);
    expect(labelClipFeather(20)).toBe(5);
  });

  it("fades labels on shrunken nodes and drops nodes that have vanished", () => {
    const input = setup();
    input.nodes[0]!.screen.scale = 0.4;
    input.nodes[2]!.screen.visibility = 0;
    const scene = buildScene(input);
    // c is gone from every pass; a keeps its node but loses its label.
    expect(bg(scene).nodes.count).toBe(2);
    expect(scene.labels.count).toBe(1);
    // Nodes a and b, and the a -> b link; b -> c fades out along its length.
    expect(bg(scene).field.count).toBe(2 + 2);
    const last = 3 * FIELD_STRIDE;
    expect(Array.from(bg(scene).field.data.subarray(last + 10, last + 12))).toEqual([1, 0]);
  });

  it("reuses the scene's buffers between frames", () => {
    const input = setup();
    const scene = buildScene(input);
    const field = bg(scene).field;
    buildScene(input, scene);
    expect(bg(scene).field).toBe(field);
    expect(field.count).toBe(5);
  });
});

describe("hover fade", () => {
  const bgOf = (scene: ReturnType<typeof buildScene>) => scene.layers[BACKGROUND];
  const hlOf = (scene: ReturnType<typeof buildScene>) => scene.layers[HIGHLIGHT];
  const labelAlphas = (scene: ReturnType<typeof buildScene>) =>
    Array.from(scene.labels.view()).filter((_v, i) => i % LABEL_STRIDE === 8);
  const rgbAt = (data: Float32Array, o: number) => Array.from(data.subarray(o, o + 3));

  it("approaches a target by a bounded step, landing on it", () => {
    expect(approach(0, 1, 0.25)).toBe(0.25);
    expect(approach(0.9, 1, 0.25)).toBe(1);
    expect(approach(0.5, 0, 0.25)).toBe(0.25);
    expect(approach(0.2, 0, 1)).toBe(0);
    expect(approach(0.2, 1, Infinity)).toBe(1);
  });

  it("steps each node and link towards whether it is active", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "a");
    expect(stepHighlight(input.nodes, input.links, 0.5)).toBe(true);
    // a, its neighbour b and the links between them are half way in; c and b -> c stay out.
    expect(input.nodes.map((n) => n.highlight)).toEqual([0.5, 0.5, 0]);
    expect(input.links.map((l) => l.highlight)).toEqual([0.5, 0.5, 0]);
    expect(stepHighlight(input.nodes, input.links, 0.5)).toBe(false);
    expect(input.nodes.map((n) => n.highlight)).toEqual([1, 1, 0]);
    // Moving the hover to c fades a out while c and b -> c fade in; b stays lit throughout.
    applyHover(input.nodes, input.links, "c");
    expect(stepHighlight(input.nodes, input.links, 0.5)).toBe(true);
    expect(input.nodes.map((n) => n.highlight)).toEqual([0.5, 1, 0.5]);
    expect(input.links.map((l) => l.highlight)).toEqual([0.5, 0.5, 0.5]);
  });

  it("puts a hover that has just begun in front at once, without changing colour", () => {
    const input = setup({ arrows: true });
    const before = buildScene(input);
    applyHover(input.nodes, input.links, "a");
    for (const n of input.nodes) n.highlight = 0;
    for (const l of input.links) l.highlight = 0;
    input.hoveredId = "a";
    input.hoverAmount = 0;
    const scene = buildScene(input);
    // The background membrane is drawn just as before, with no hover (bar the hovered node moving
    // last), so its look fades from there...
    const records = (buf: InstanceBuffer) =>
      Array.from({ length: buf.count }, (_v, i) =>
        Array.from(buf.data.subarray(i * buf.stride, (i + 1) * buf.stride)).join(),
      ).sort();
    expect(records(bgOf(scene).field)).toEqual(records(bgOf(before).field));
    expect(labelAlphas(scene)).toEqual(labelAlphas(before));
    // ...but a, b and a -> b are already in front of it, opaque and in the same colours; only c
    // and b -> c are left behind.
    expect(bgOf(scene).nodes.count).toBe(1);
    expect(bgOf(scene).arrows.count).toBe(1);
    const lit = hlOf(scene).nodes;
    expect(lit.count).toBe(2);
    expect([lit.data[0], lit.data[NODE_STRIDE]]).toEqual([100, 0]);
    expect([lit.data[11], lit.data[NODE_STRIDE + 11]]).toEqual([1, 1]);
    expect(rgbAt(lit.data, 4)).toEqual(blue.map(Math.fround));
    expect(rgbAt(lit.data, NODE_STRIDE + 4)).toEqual(red.map(Math.fround));
    expect(hlOf(scene).field.count).toBe(3);
    expect(rgbAt(hlOf(scene).field.data, 2 * FIELD_STRIDE + 7)).toEqual(
      palette.lightgray.map(Math.fround),
    );
    expect(hlOf(scene).arrows.count).toBe(2);
  });

  it("dims, colours and labels part of the way mid-fade", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    // Half way in: the eased weight of 0.5 is 0.5.
    stepHighlight(input.nodes, input.links, 0.5);
    input.hoverAmount = 0.5;
    const scene = buildScene(input);
    // c, alone in the background, is dimmed half as far as a full hover dims it.
    const bgNodes = bgOf(scene).nodes;
    expect(bgNodes.count).toBe(1);
    const c = 0;
    expect(Array.from(bgNodes.data.subarray(c, c + 2))).toEqual([0, 100]);
    expect(rgbAt(bgNodes.data, c + 4)).toEqual(
      mixRgb(red, palette.light, DIM_FADE * 0.5).map(Math.fround),
    );
    expect(bgNodes.data[c + 11]).toBe(1);
    // The hovered a, drawn last, is still faded the rest of the way: a quarter of a full dim.
    const lit = hlOf(scene).nodes;
    expect(rgbAt(lit.data, NODE_STRIDE + 4).map((v) => +v.toFixed(5))).toEqual(
      mixRgb(red, palette.light, DIM_FADE * 0.25).map((v) => +Math.fround(v).toFixed(5)),
    );
    // a -> b, half highlighted, is half way between the half-dimmed rest colour and grey.
    const restLink = mixRgb(palette.lightgray, palette.light, DIM_FADE * 0.5);
    const link = rgbAt(hlOf(scene).field.data, 2 * FIELD_STRIDE + 7);
    mixRgb(restLink, palette.gray, 0.5).forEach((v, i) => expect(link[i]).toBeCloseTo(v, 5));
    // Plain, every label has alpha 1, half hidden by the half-faded hover. c's stops there; b's
    // and the hovered a's (last) are half way from that to fully opaque.
    const alphas = labelAlphas(scene);
    expect(alphas.length).toBe(3);
    expect(alphas[0]).toBeCloseTo(0.75); // b
    expect(alphas[1]).toBeCloseTo(0.5); // c
    expect(alphas[2]).toBeCloseTo(0.75); // a
  });

  it("switches which layer is in front at once and crossfades only the look", () => {
    // An active element is opaque in front from the start, over a background copy fading out.
    expect(layerOpacities(true, 0)).toEqual([0, 1, 1]);
    expect(layerOpacities(true, 0.25)).toEqual([0, 0.75, 1]);
    expect(layerOpacities(true, 1)).toEqual([0, 0, 1]);
    // An inactive one is behind everything active at once: an opaque copy behind the whole
    // background until it is gone, under a background copy fading in.
    expect(layerOpacities(false, 1)).toEqual([1, 0, 0]);
    expect(layerOpacities(false, 0.25)).toEqual([1, 0.75, 0]);
    expect(layerOpacities(false, 0)).toEqual([0, 1, 0]);
  });

  it("draws a membrane fading between the layers in each, by its opacity there", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "c");
    stepHighlight(input.nodes, input.links, 1);
    // The hover leaves: b, c and b -> c are half lit. They drop behind the background at once, in
    // their own membrane, and fade in over it in the background's.
    applyHover(input.nodes, input.links, null);
    input.hoveredId = null;
    stepHighlight(input.nodes, input.links, 0.5);
    input.hoverAmount = 0.5;
    const layer = (scene: ReturnType<typeof buildScene>, index: number) => scene.layers[index]!;
    const values = (buf: InstanceBuffer, stride: number, at: number) =>
      Array.from({ length: buf.count }, (_v, i) => buf.data[i * stride + at]);
    const organic = buildScene(input);
    expect(layer(organic, HIGHLIGHT).field.count + layer(organic, HIGHLIGHT).nodes.count).toBe(0);
    // Receding: the membrane of b, c, then b -> c, opaque and without a halo.
    expect(values(layer(organic, RECEDING).field, FIELD_STRIDE, 12)).toEqual([1, 1, 1]);
    expect(layer(organic, RECEDING).glow).toBe(0);
    // Background: a, b, c, then a -> b and b -> c, the receding ones half faded in.
    expect(values(bgOf(organic).field, FIELD_STRIDE, 12)).toEqual([1, 0.5, 0.5, 1, 0.5]);
    // Nodes look the same in any layer, so they are simply back in the background, opaque.
    expect(layer(organic, RECEDING).nodes.count).toBe(0);
    expect(values(bgOf(organic).nodes, NODE_STRIDE, 11)).toEqual([1, 1, 1]);
    // So are plain lines and arrows.
    input.options = { ...input.options, organic: false, arrows: true };
    const plain = buildScene(input);
    expect(layer(plain, RECEDING).lines.count + layer(plain, RECEDING).arrows.count).toBe(0);
    expect(values(bgOf(plain).lines, 8, 7)).toEqual([1, 1]);
  });

  it("leaves only the background once a fade out ends", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "c");
    stepHighlight(input.nodes, input.links, 1);
    applyHover(input.nodes, input.links, null);
    input.hoveredId = null;
    stepHighlight(input.nodes, input.links, 0.5);
    let scene = buildScene(input);
    expect(scene.layers[RECEDING]!.field.count).toBe(3);
    expect(stepHighlight(input.nodes, input.links, 0.5)).toBe(false);
    input.hoverAmount = 0;
    scene = buildScene(input, scene);
    for (const index of [RECEDING, HIGHLIGHT]) {
      expect(scene.layers[index]!.field.count + scene.layers[index]!.nodes.count).toBe(0);
    }
    // a -> b and b -> c, plain light grey and opaque.
    const links = bgOf(scene).field;
    for (const o of [3 * FIELD_STRIDE, 4 * FIELD_STRIDE]) {
      expect(Array.from(links.data.subarray(o + 7, o + 10))).toEqual(
        palette.lightgray.map(Math.fround),
      );
      expect(links.data[o + 12]).toBe(1);
    }
  });
});

describe("hover and hit testing", () => {
  it("marks the hovered node, its links and its neighbours active", () => {
    const { nodes, links } = setup();
    applyHover(nodes, links, "b");
    expect(nodes.map((n) => n.active)).toEqual([true, true, true]);
    applyHover(nodes, links, "c");
    expect(nodes.map((n) => n.active)).toEqual([false, true, true]);
    expect(links.map((l) => l.active)).toEqual([false, false, true]);
    applyHover(nodes, links, null);
    expect(nodes.some((n) => n.active)).toBe(false);
  });

  it("finds the closest visible node on screen, with a few pixels of slack", () => {
    const a = renderNode("a", 0, 0, red);
    const b = renderNode("b", 15, 0, red);
    expect(hitTest([a, b], 2, 0)?.sim.id).toBe("a");
    expect(hitTest([a, b], 12, 0)?.sim.id).toBe("b");
    expect(hitTest([a, b], 0, 13)?.sim.id).toBe("a");
    expect(hitTest([a, b], 0, 15)).toBeNull();
    // Bigger on screen means a bigger target.
    a.screen.scale = 2;
    expect(hitTest([a, b], 0, 23)?.sim.id).toBe("a");
    // Vanishing nodes can't be hit.
    a.screen.visibility = 0.2;
    expect(hitTest([a, b], 0, 0)).toBeNull();
  });

  it("keeps the hovered node until the pointer leaves it", () => {
    const a = renderNode("a", 0, 0, red);
    const b = renderNode("b", 15, 0, red);
    // Nearer b, but still on the held a.
    expect(hitTest([a, b], 12, 0)?.sim.id).toBe("b");
    expect(hitTest([a, b], 12, 0, a)?.sim.id).toBe("a");
    // b drifts right under the pointer: a keeps it.
    b.screen.x = 5;
    expect(hitTest([a, b], 5, 0, a)?.sim.id).toBe("a");
    // Off a, the hover passes on.
    expect(hitTest([a, b], 16, 0, a)?.sim.id).toBe("b");
    expect(hitTest([a, b], 0, 30, a)).toBeNull();
    // A held node that has vanished holds nothing.
    a.screen.visibility = 0.2;
    expect(hitTest([a, b], 5, 0, a)?.sim.id).toBe("b");
  });
});

describe("travelling down a highlighted link", () => {
  // Hovering c highlights c, b and the b-c link, from (0, 100) to (100, 0). d sits on that link
  // but isn't a neighbour of c.
  function hoverC() {
    const input = setup();
    const d = renderNode("d", 50, 50, red);
    const nodes = [...input.nodes, d];
    applyHover(nodes, input.links, "c");
    const held = nodes[2]!;
    const at = (x: number, y: number, h: RenderNode | null = held, slack = 14) =>
      hoverTarget(nodes, input.links, x, y, h, slack)?.sim.id ?? null;
    return { at };
  }

  it("measures the distance to a segment, ends included", () => {
    expect(distanceToSegment(5, 3, 0, 0, 10, 0)).toBe(3);
    expect(distanceToSegment(-4, 3, 0, 0, 10, 0)).toBe(5);
    expect(distanceToSegment(13, 4, 0, 0, 10, 0)).toBe(5);
    expect(distanceToSegment(3, 4, 0, 0, 0, 0)).toBe(5);
  });

  it("measures the distance to the nearest highlighted link only", () => {
    const { nodes, links } = setup();
    expect(activeLinkDistance(links, 50, 10)).toBe(Infinity);
    applyHover(nodes, links, "c");
    // a-b (y = 0) is nearer, but only b-c is highlighted.
    expect(activeLinkDistance(links, 50, 10)).toBeCloseTo(40 / Math.SQRT2);
    applyHover(nodes, links, "a");
    expect(activeLinkDistance(links, 50, 10)).toBe(10);
  });

  it("keeps the hover while the pointer stays near a highlighted link", () => {
    const { at } = hoverC();
    expect(at(2, 98)).toBe("c");
    // Off c, but on the link or within the slack of it.
    expect(at(30, 70)).toBe("c");
    expect(at(30, 80)).toBe("c");
    // Too far from the link: the hover goes, as it did before.
    expect(at(30, 95)).toBeNull();
    // Without a hover, being near a link hovers nothing.
    expect(at(30, 70, null)).toBeNull();
    // No slack: only the node itself holds the hover.
    expect(at(30, 70, undefined, 0)).toBeNull();
  });

  it("hands the hover to the neighbour reached along the link", () => {
    const { at } = hoverC();
    expect(at(88, 10)).toBe("b");
  });

  it("doesn't let a node that isn't highlighted take the hover on the way", () => {
    const { at } = hoverC();
    expect(at(50, 50)).toBe("c");
    // Away from the hover, it is hovered as usual.
    expect(at(50, 50, null)).toBe("d");
  });
});

describe("shiftAlong", () => {
  it("counts a move away from the centre in full", () => {
    expect(shiftAlong(10, 50, 100)).toBe(10);
    expect(shiftAlong(-10, -95, 100)).toBe(-10);
  });

  it("counts a move towards the centre less the closer the mouse is to the edge", () => {
    // About the same near the centre, less and less further out, nothing at the edge.
    expect(shiftAlong(-10, 10, 100)).toBeCloseTo(-9.9);
    expect(shiftAlong(-10, 50, 100)).toBeCloseTo(-7.5);
    expect(shiftAlong(10, -90, 100)).toBeCloseTo(1.9);
    expect(shiftAlong(-10, 100, 100)).toBeCloseTo(0);
    expect(shiftAlong(-10, 140, 100)).toBeCloseTo(0);
    // How much more moving out shifts the group than moving in: nothing at the centre, growing
    // towards the edge.
    const gap = (offset: number) =>
      Math.abs(shiftAlong(10, offset, 100)) - Math.abs(shiftAlong(-10, offset, 100));
    expect(gap(0)).toBe(0);
    expect(gap(20)).toBeLessThan(gap(60));
    expect(gap(60)).toBeLessThan(gap(99));
  });

  it("leaves a move at the centre, or along a canvas with no size, alone", () => {
    expect(shiftAlong(-10, 0, 100)).toBe(-10);
    expect(shiftAlong(-10, 5, 0)).toBe(-10);
  });

  it("follows hoverEdgeBias", () => {
    // 1 is the default curve.
    expect(shiftAlong(-10, 50, 100, 1)).toBeCloseTo(shiftAlong(-10, 50, 100));
    expect(shiftAlong(10, 50, 100, 1)).toBe(10);
    // 0 counts every move in full.
    expect(shiftAlong(-10, 90, 100, 0)).toBe(-10);
    expect(shiftAlong(10, 90, 100, 0)).toBe(10);
    // Higher stops inward moves sooner: at 1/sqrt(bias) of the way out.
    expect(shiftAlong(-10, 50, 100, 2)).toBeCloseTo(-5);
    expect(shiftAlong(-10, 71, 100, 2)).toBeCloseTo(0, 1);
    expect(shiftAlong(-10, 90, 100, 2)).toBeCloseTo(0);
    // ...and counts outward moves more near an edge, up to bias times at it.
    expect(shiftAlong(10, 0, 100, 3)).toBe(10);
    expect(shiftAlong(10, 50, 100, 3)).toBeCloseTo(15);
    expect(shiftAlong(-10, -100, 100, 3)).toBeCloseTo(-30);
  });
});

describe("lens", () => {
  const W = 400;
  const H = 300;
  const lens = (mode: Lens["mode"], cx = W / 2, cy = H / 2): Lens => ({
    mode,
    width: W,
    height: H,
    margin: 10,
    cx,
    cy,
    magnification: 2.5,
  });

  it("crossfades from a pull into the lens without passing through the plain layout", () => {
    const pull = { ...lens("focus", 120, 90), magnification: 0.6 };
    const at = (amount: number) => ({ ...pull, mix: { magnification: 5, amount } });
    const magnify = { ...pull, magnification: 5 };
    const point = (l: Lens) => project(l, 150, 100);
    // The ends are exactly the two lenses.
    expect(point(at(0))).toEqual(point(pull));
    expect(point(at(1)).x).toBeCloseTo(point(magnify).x, 9);
    expect(point(at(1)).scale).toBeCloseTo(point(magnify).scale, 9);
    // In between, a node near the pointer only ever grows: no dip back to its plain size.
    let previous = 0;
    for (let a = 0; a <= 1.0001; a += 0.05) {
      const scale = point(at(a)).scale;
      expect(scale).toBeGreaterThanOrEqual(previous);
      expect(scale).toBeGreaterThan(1);
      previous = scale;
    }
    expect(project(at(0.5), 120, 90).scale).toBeCloseTo((1 / 0.6 + 5) / 2);
    // And it still inverts, for dragging and hover physics mid-transition.
    for (const amount of [0.1, 0.5, 0.9]) {
      for (let i = 0; i < 100; i++) {
        const ux = 10 + ((i * 37) % 380);
        const uy = 10 + ((i * 53) % 280);
        const p = project(at(amount), ux, uy);
        const [bx, by] = unproject(at(amount), p.x, p.y);
        expect(bx).toBeCloseTo(ux, 3);
        expect(by).toBeCloseTo(uy, 3);
      }
    }
  });

  for (const mode of ["focus", "scroll"] as const) {
    it(`${mode}: keeps points in reach of the canvas and round-trips`, () => {
      const l = lens(mode, 120, 90);
      // The scroll lens carries on past the margin, up to m / (m - 1) of the way to it.
      const far = mode === "focus" ? 1 : 50;
      const reach = mode === "focus" ? 1 : 2.5 / 1.5;
      for (let i = 0; i < 400; i++) {
        const ux = 10 + ((i * 37) % 380) * far;
        const uy = 10 + ((i * 53) % 280) * far;
        const p = project(l, ux, uy);
        expect(p.x).toBeGreaterThanOrEqual(l.cx - (l.cx - 10) * reach - 1e-6);
        expect(p.x).toBeLessThanOrEqual(l.cx + (W - 10 - l.cx) * reach + 1e-6);
        expect(p.y).toBeGreaterThanOrEqual(l.cy - (l.cy - 10) * reach - 1e-6);
        expect(p.y).toBeLessThanOrEqual(l.cy + (H - 10 - l.cy) * reach + 1e-6);
      }
      // Inverting is needed under the pointer, inside the canvas, and for taps on the scroll lens.
      for (let i = 0; i < 400; i++) {
        const ux = 10 + ((i * 37) % 380);
        const uy = 10 + ((i * 53) % 280);
        const p = project(l, ux, uy);
        const [bx, by] = unproject(l, p.x, p.y);
        expect(bx).toBeCloseTo(ux, 3);
        expect(by).toBeCloseTo(uy, 3);
      }
    });

    it(`${mode}: magnifies the centre and shrinks towards the rim`, () => {
      const l = lens(mode);
      expect(project(l, W / 2, H / 2).scale).toBeCloseTo(2.5);
      let previous = Infinity;
      for (let x = W / 2 + 1; x < W - 10; x += 10) {
        const s = project(l, x, H / 2).scale;
        expect(s).toBeLessThan(previous);
        previous = s;
      }
    });
  }

  it("focus: leaves the canvas rim where it is", () => {
    const l = lens("focus", 100, 100);
    const p = project(l, W - 10, 50);
    expect(p.x).toBeCloseTo(W - 10);
    expect(project(l, 100, 100)).toEqual({ x: 100, y: 100, scale: 2.5 });
  });

  it("focus: carries a graph bigger than the canvas on past the margin, off the canvas", () => {
    const l = lens("focus", 100, 100);
    // Along the ray to the right the margin is 290 pixels from the centre, and the map leaves it
    // at the slope it reaches there, 1/m: 100 more layout pixels go 40 pixels further out.
    const rim = project(l, W - 10, 100);
    const past = project(l, W - 10 + 100, 100);
    expect(rim.x).toBeCloseTo(W - 10);
    expect(past.x - rim.x).toBeCloseTo(100 / 2.5);
    // It doesn't jump at the margin, and nodes keep shrinking out past it.
    const inside = project(l, W - 10 - 1e-6, 100);
    const outside = project(l, W - 10 + 1e-6, 100);
    expect(outside.x).toBeCloseTo(inside.x, 5);
    expect(outside.scale).toBeCloseTo(inside.scale, 5);
    let previous = rim;
    for (let x = W; x < W + 2000; x += 100) {
      const p = project(l, x, 100);
      expect(p.x).toBeGreaterThan(previous.x);
      expect(p.scale).toBeLessThan(previous.scale);
      previous = p;
    }
    // Far points round-trip, for the lens, a pull, and the crossfade between them.
    const pull = { ...l, magnification: 0.6 };
    const mixed = { ...pull, mix: { magnification: 5, amount: 0.4 } };
    for (const each of [l, pull, mixed]) {
      for (let i = 0; i < 100; i++) {
        const ux = -1500 + ((i * 373) % 3400);
        const uy = -1200 + ((i * 531) % 2700);
        const p = project(each, ux, uy);
        const [bx, by] = unproject(each, p.x, p.y);
        expect(bx).toBeCloseTo(ux, 3);
        expect(by).toBeCloseTo(uy, 3);
      }
    }
  });

  it("scroll: is the focus lens at the centre, carried on past the margin", () => {
    const scroll = lens("scroll");
    const focus = lens("focus");
    for (let i = 0; i < 100; i++) {
      const ux = 10 + ((i * 37) % 380);
      const uy = 10 + ((i * 53) % 280);
      expect(project(scroll, ux, uy)).toEqual(project(focus, ux, uy));
    }
    // Past the margin it keeps going outwards, more and more slowly, instead of stopping at it.
    let previous = project(scroll, W - 10, H / 2);
    for (let x = W; x < W + 2000; x += 100) {
      const p = project(scroll, x, H / 2);
      expect(p.x).toBeGreaterThan(previous.x);
      expect(p.x - previous.x).toBeLessThan(100);
      expect(p.scale).toBeLessThan(previous.scale);
      previous = p;
    }
    // A tap past the margin still finds the layout point it shows.
    const p = project(scroll, W + 150, H / 2 - 40);
    const [bx, by] = unproject(scroll, p.x, p.y);
    expect(bx).toBeCloseTo(W + 150, 3);
    expect(by).toBeCloseTo(H / 2 - 40, 3);
  });

  it("scroll: shrinks far-away nodes until they vanish", () => {
    const l = lens("scroll");
    const far = project(l, W / 2 + 2000, H / 2);
    expect(far.scale).toBeLessThan(0.05);
    expect(visibility(far.scale, 0.75)).toBe(0);
    expect(visibility(project(l, W / 2, H / 2).scale, 0.75)).toBe(1);
  });

  it("focus: hides nodes the lens squeezes against the rim, and only once it is strong", () => {
    const strong = { ...lens("focus"), magnification: 5 };
    // Rim scale is 1 / sqrt(m): 0.45 at m = 5, under two thirds of 0.75.
    expect(visibility(project(strong, W - 10, H / 2).scale, 0.75)).toBe(0);
    expect(visibility(project(strong, W / 2 + 20, H / 2).scale, 0.75)).toBe(1);
    const off = { ...strong, magnification: 1 };
    expect(visibility(project(off, W - 10, H / 2).scale, 0.75)).toBe(1);
    expect(visibility(0.01, 0)).toBe(1);
  });

  it("focus: finds how far out the lens still draws nodes at a given size", () => {
    for (const m of [2.5, 5, 16]) {
      for (const minScale of [0.9, 1, 2]) {
        const fraction = focusKeepFraction(m, minScale);
        const l = { ...lens("focus"), magnification: m };
        // Along a ray to the right, the margin is W - 10 - W / 2 = 190 pixels away.
        const at = (x: number) => project(l, W / 2 + x * 190, H / 2).scale;
        if (fraction < 1) expect(at(fraction)).toBeCloseTo(minScale, 6);
        expect(at(fraction * 0.9)).toBeGreaterThan(minScale - 1e-9);
      }
    }
    // A plain lens draws everything at its plain size, and no lens magnifies past m.
    expect(focusKeepFraction(1, 1)).toBe(1);
    expect(focusKeepFraction(5, 6)).toBe(0);
    expect(focusKeepFraction(5, 0.1)).toBe(1);
  });

  it("focus: keeps a box around the centre, reaching away from an edge it is against", () => {
    expect(keepBox(lens("focus"), 0.5)).toEqual([105, 80, 295, 220]);
    expect(keepBox(lens("focus"), 1)).toEqual([10, 10, 390, 290]);
    // Hard against the left edge (the margin), the box only reaches right.
    expect(keepBox(lens("focus", 10, H / 2), 0.5)).toEqual([10, 80, 200, 220]);
    // Every point in the box is drawn at least as big as the fraction promises.
    const l = { ...lens("focus", 30, 40), magnification: 5 };
    const fraction = focusKeepFraction(5, 1);
    const [left, top, right, bottom] = keepBox(l, fraction);
    for (let i = 0; i <= 10; i++) {
      for (let j = 0; j <= 10; j++) {
        const x = left + ((right - left) * i) / 10;
        const y = top + ((bottom - top) * j) / 10;
        expect(project(l, x, y).scale).toBeGreaterThan(1 - 1e-9);
      }
    }
  });

  it("focus: below 1, draws everything towards the centre and grows nodes nearest the mouse", () => {
    const l = { ...lens("focus", 10, H / 2), magnification: 0.6 };
    const scales: number[] = [];
    for (const ux of [60, 150, 300]) {
      const p = project(l, ux, H / 2);
      expect(p.x).toBeLessThan(ux);
      expect(p.x).toBeGreaterThan(10);
      expect(p.scale).toBeGreaterThan(1);
      scales.push(p.scale);
      const [bx] = unproject(l, p.x, p.y);
      expect(bx).toBeCloseTo(ux, 6);
    }
    expect(scales[0]!).toBeGreaterThan(scales[1]!);
    expect(scales[1]!).toBeGreaterThan(scales[2]!);
    expect(project(l, 10, H / 2).scale).toBeCloseTo(1 / 0.6);
    // The rim stays where it is, with no growth at the opposite edge.
    expect(project(l, W - 10, H / 2).x).toBeCloseTo(W - 10);
    expect(project(l, W - 10, H / 2).scale).toBeCloseTo(1);
  });

  it("works the focus lens from `reach` pixels outside the canvas, linearly", () => {
    expect(distanceOutside(50, 50, 0, 0, 100, 100)).toBe(0);
    expect(distanceOutside(130, 140, 0, 0, 100, 100)).toBe(50);
    expect(lensStrength(0, 50)).toBe(1);
    expect(lensStrength(10, 50)).toBeCloseTo(0.8);
    expect(lensStrength(25, 50)).toBeCloseTo(0.5);
    expect(lensStrength(50, 50)).toBe(0);
    expect(lensStrength(80, 50)).toBe(0);
    expect(lensStrength(1, 0)).toBe(0);
  });

  it("fades labels out away from the lens centre, and has none past the radius", () => {
    expect(labelRange(100, 160)).toBe(1);
    expect(labelRange(112, 160)).toBe(1);
    expect(labelRange(140, 160)).toBeGreaterThan(0);
    expect(labelRange(140, 160)).toBeLessThan(1);
    expect(labelRange(160, 160)).toBe(0);
    expect(labelRange(200, 160)).toBe(0);
    expect(labelRange(1e6, 0)).toBe(1);
  });

  it("keeps a moving focus inside the margin", () => {
    expect(clampCentre(lens("focus"), -5, 500)).toEqual([10, H - 10]);
  });

  it("projects nodes through the fit and the lens", () => {
    const n = renderNode("a", 5, -5, red);
    projectNodes([n], { k: 1, x: W / 2 - 5, y: H / 2 + 5 }, lens("focus"));
    expect(n.screen).toEqual({ x: W / 2, y: H / 2, scale: 2.5, visibility: 1, labelRange: 1 });
  });

  it("limits labels to a range around the lens centre", () => {
    const near = renderNode("near", W / 2 + 20, H / 2, red);
    const far = renderNode("far", W - 20, H / 2, red);
    const fit = { k: 1, x: 0, y: 0 };
    const effect = { hideScale: 0, labelRadius: 100 };
    projectNodes([near, far], fit, lens("focus"), effect);
    expect(near.screen.labelRange).toBe(1);
    expect(far.screen.labelRange).toBe(0);
    projectNodes([near, far], fit, lens("focus"), { ...effect, labelRadius: 0 });
    expect(far.screen.labelRange).toBe(1);
  });

  it("draws a node being revealed only as far as it has faded in, popping if it pops", () => {
    const fit = { k: 1, x: W / 2 - 5, y: H / 2 + 5 };
    const n = renderNode("a", 5, -5, red);
    n.reveal = 0.5;
    projectNodes([n], fit, lens("focus"));
    expect(n.screen.visibility).toBeCloseTo(0.5);
    expect(n.screen.scale).toBeCloseTo(2.5);
    n.revealPop = true;
    projectNodes([n], fit, lens("focus"));
    expect(n.screen.scale).toBeCloseTo(2.5 * popScale(0.5));
    expect(popScale(0)).toBeCloseTo(0);
    expect(popScale(0.1)).toBeLessThan(0.1);
    expect(popScale(0.2)).toBeLessThan(0.2);
    expect(popScale(0.8)).toBeGreaterThan(1);
    expect(popScale(1)).toBe(1);
  });

  it("draws nodes smaller when a big layout is squeezed to fit, but not as much smaller", () => {
    const n = renderNode("a", 50, -50, red);
    projectNodes([n], { k: 0.25, x: W / 2 - 12.5, y: H / 2 + 12.5 }, lens("focus"));
    expect(n.screen.x).toBeCloseTo(W / 2);
    expect(n.screen.scale).toBeCloseTo(2.5 * 0.5);
    expect(layoutNodeScale(100)).toBeCloseTo(Math.SQRT2);
  });
});

describe("link pull", () => {
  it("grows smoothly as the lens nears a node, and is gone past the radius", () => {
    const n = renderNode("n", 0, 0, red); // radius 10 on screen
    const at = (x: number) => pullWeights([n], x, 0, 100).get(n.sim.id) ?? 0;
    expect(at(0)).toBe(1);
    expect(at(10)).toBe(1); // on its edge
    expect(at(60)).toBeCloseTo(0.5);
    expect(at(110)).toBe(0);
    let previous = 1;
    for (let x = 10; x <= 110; x += 5) {
      expect(at(x)).toBeLessThanOrEqual(previous);
      previous = at(x);
    }
    expect(pullWeights([n], 0, 0, 0).size).toBe(0);
  });

  it("shortens physical rest lengths when either endpoint is near the lens", () => {
    expect(pulledLinkDistance(250, 0, 1, 0)).toBe(250);
    expect(pulledLinkDistance(250, 0.5, 1, 0)).toBe(125);
    expect(pulledLinkDistance(250, 0.5, 0, 1)).toBe(125);
    expect(pulledLinkDistance(250, 0.5, 0.5, 0)).toBe(187.5);
    expect(pulledLinkDistance(250, 0.9, 1, 0)).toBeCloseTo(25);
    expect(pulledLinkDistance(250, 0.5, 0, 0)).toBe(250);
  });

  it("grows linked nodes as their shorter physical links bring them closer to the lens", () => {
    const linked = renderNode("linked", 400, 150, red);
    const l: Lens = {
      mode: "focus",
      width: 400,
      height: 300,
      margin: 10,
      cx: 200,
      cy: 150,
      magnification: 5,
    };
    const fit = { k: 1, x: 0, y: 0 };
    projectNodes([linked], fit, l);
    const originalScale = linked.screen.scale;

    linked.sim.x = 200 + pulledLinkDistance(200, 0.5, 1, 0);
    projectNodes([linked], fit, l);
    expect(linked.sim.x).toBe(300);
    expect(linked.screen.x).toBeLessThan(400);
    expect(linked.screen.scale).toBeGreaterThan(originalScale);
  });
});

describe("hover isolation", () => {
  function node(id: string): GraphNode {
    return { id, text: id, external: false, tag: false, radius: 10, x: 0, y: 0 };
  }
  const [h, n1, n2, r1, r2] = ["h", "n1", "n2", "r1", "r2"].map(node) as GraphNode[];
  const nodes = [h!, n1!, n2!, r1!, r2!];
  const link = (source: GraphNode, target: GraphNode): GraphLink => ({ source, target });
  // h links to n1 and n2; n1 also links to r1 (a link out of the neighbourhood); r1 links to r2.
  const links = [link(h!, n1!), link(h!, n2!), link(n1!, r1!), link(r1!, r2!)];
  const focus = new Set(["h", "n1", "n2"]);

  it("splits the hovered neighbourhood from the rest, or keeps one group", () => {
    expect(focusGroups(nodes, focus).map((g) => g.map((n) => n.id))).toEqual([
      ["h", "n1", "n2"],
      ["r1", "r2"],
    ]);
    expect(focusGroups(nodes, new Set())).toEqual([nodes]);
    expect(focusGroups([h!, n1!], new Set(["h", "n1"]))).toEqual([[h, n1]]);
  });

  it("matches d3's degree-based link strength when nothing is hovered", () => {
    // Degrees: h 2, n1 2, n2 1, r1 2, r2 1.
    expect(groupedLinkStrengths(links, new Set(), 1)).toEqual([1 / 2, 1, 1 / 2, 1]);
    expect(groupedLinkStrengths(links, new Set(), 0.5)).toEqual([1 / 4, 1 / 2, 1 / 4, 1 / 2]);
  });

  it("drops springs between the groups, and counts degrees within each group", () => {
    // n1-r1 crosses the groups. Without it n1 and r1 each have one link left, so h-n1 and r1-r2
    // get the full strength of their least-connected end.
    expect(groupedLinkStrengths(links, focus, 1)).toEqual([1, 1, 0, 1]);
  });

  it("keeps every force joined while dragging, but still gathers the group round its centre", () => {
    // A stand-in for d3 that records how the simulation sets up its forces.
    const forces = new Map<string, (alpha: number) => void>();
    const chargeGroups: string[][] = [];
    let linkStrength: (l: GraphLink, i: number) => number = () => Number.NaN;
    const chainable = () => {
      const f = Object.assign(() => {}, {
        distance: () => f,
        distanceMin: () => f,
        strength: (s: unknown) => {
          if (typeof s === "function") linkStrength = s as typeof linkStrength;
          return f;
        },
        initialize: (_nodes: GraphNode[]) => {},
      });
      return f;
    };
    const fresh = nodes.map((n) => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }));
    const byId = new Map(fresh.map((n) => [n.id, n]));
    const freshLinks = links.map((l) => link(byId.get(l.source.id)!, byId.get(l.target.id)!));
    const sim: Record<string, unknown> = {
      force(name: string, f: { (alpha: number): void; initialize?: (n: GraphNode[]) => void }) {
        forces.set(name, f);
        f.initialize?.(fresh);
        return sim;
      },
    };
    const d3 = {
      forceLink: () => chainable(),
      forceCollide: () => chainable(),
      forceManyBody: () =>
        Object.assign(chainable(), {
          initialize: (group: GraphNode[]) => chargeGroups.push(group.map((n) => n.id)),
        }),
      forceSimulation: () => sim,
    };
    const simulation = createSimulation(
      d3,
      { nodes: fresh, links: freshLinks, linkKeys: new Set() },
      { centreStrength: 0.5, chargeStrength: -1, linkStrength: 1, linkDistance: 10 },
    );
    const strengths = () => freshLinks.map((l, i) => linkStrength(l, i));

    // Hovering splits the physics in two.
    chargeGroups.length = 0;
    simulation.isolate(new Set(focus));
    expect(chargeGroups).toEqual([
      ["h", "n1", "n2"],
      ["r1", "r2"],
    ]);
    expect(strengths()).toEqual([1, 1, 0, 1]);

    // Dragging keeps one group, so n1 -> r1 stays a spring and pulls the rest along...
    chargeGroups.length = 0;
    simulation.isolate(new Set(focus), false);
    expect(chargeGroups).toEqual([["h", "n1", "n2", "r1", "r2"]]);
    expect(strengths()).toEqual([1 / 2, 1, 1 / 2, 1]);
    // ...while the dragged node's neighbourhood is still pulled towards it.
    simulation.focusCentre([100, 0]);
    forces.get("centre")!(1);
    expect(fresh.map((n) => n.vx)).toEqual([50, 50, 50, 0, 0]);
  });

  it("scales repulsion and collision with the layout's length scale", () => {
    // What each new repulsion and collision force was made with.
    const charges: { strength: number; distanceMin: number }[] = [];
    const radii: ((n: GraphNode) => number)[] = [];
    const chainable = () => {
      const f = Object.assign(() => {}, {
        distance: () => f,
        distanceMin: () => f,
        strength: () => f,
        initialize: () => {},
      });
      return f;
    };
    const sim: Record<string, unknown> = {
      force(_name: string, f: { initialize?: (n: GraphNode[]) => void }) {
        f.initialize?.([]);
        return sim;
      },
    };
    const d3 = {
      forceLink: () => chainable(),
      forceCollide: (radius: (n: GraphNode) => number) => (radii.push(radius), chainable()),
      forceManyBody: () => {
        const c = { strength: 0, distanceMin: 0 };
        charges.push(c);
        const f = Object.assign(() => {}, {
          strength: (s: number) => ((c.strength = s), f),
          distanceMin: (d: number) => ((c.distanceMin = d), f),
          initialize: () => {},
        });
        return f;
      },
      forceSimulation: () => sim,
    };
    const forces = { centreStrength: 0.5, chargeStrength: -100, linkStrength: 1, linkDistance: 10 };
    const small = { ...node("s"), radius: 8 };
    const simulation = createSimulation(d3, { nodes: [], links: [], linkKeys: new Set() }, forces);
    expect(charges.at(-1)).toEqual({ strength: -100, distanceMin: 30 });
    expect(radii.at(-1)!(small)).toBe(60);
    simulation.lengthScale(0.5);
    // Repulsion falls off with distance, so a quarter of it balances links half as long.
    expect(charges.at(-1)).toEqual({ strength: -25, distanceMin: 15 });
    expect(radii.at(-1)!(small)).toBe(30);
    // A node bigger than the collision radius keeps its own.
    expect(radii.at(-1)!({ ...small, radius: 45 })).toBe(45);
    simulation.lengthScale(1);
    expect(charges.at(-1)).toEqual({ strength: -100, distanceMin: 30 });
    // Made at a scale from the start; anything but a positive number is 1.
    createSimulation(
      d3,
      { nodes: [], links: [], linkKeys: new Set() },
      { ...forces, lengthScale: 2 },
    );
    expect(charges.at(-1)).toEqual({ strength: -400, distanceMin: 60 });
    createSimulation(
      d3,
      { nodes: [], links: [], linkKeys: new Set() },
      { ...forces, lengthScale: 0 },
    );
    expect(charges.at(-1)).toEqual({ strength: -100, distanceMin: 30 });
  });

  it("holds nodes outside the simulated window still, but never the hovered neighbourhood", () => {
    const forces = new Map<string, (alpha: number) => void>();
    const chargeGroups: string[][] = [];
    const collideGroups: string[][] = [];
    const quadtrees: string[][] = [];
    let linkStrength: (l: GraphLink, i: number) => number = () => Number.NaN;
    const chainable = (groups?: string[][]) => {
      const f = Object.assign(() => {}, {
        distance: () => f,
        distanceMin: () => f,
        strength: (s: unknown) => {
          if (typeof s === "function") linkStrength = s as typeof linkStrength;
          return f;
        },
        initialize: (group: GraphNode[]) => groups?.push(group.map((n) => n.id)),
      });
      return f;
    };
    const fresh = nodes.map((n) => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }));
    const byId = new Map(fresh.map((n) => [n.id, n]));
    const freshLinks = links.map((l) => link(byId.get(l.source.id)!, byId.get(l.target.id)!));
    const sim: Record<string, unknown> = {
      force(name: string, f: { (alpha: number): void; initialize?: (n: GraphNode[]) => void }) {
        forces.set(name, f);
        f.initialize?.(fresh);
        return sim;
      },
    };
    const d3 = {
      forceLink: () => chainable(),
      forceCollide: () => chainable(collideGroups),
      forceManyBody: () => chainable(chargeGroups),
      forceSimulation: () => sim,
      // Records which nodes the still nodes' quadtree is built over; it pushes nothing.
      quadtree: (data: GraphNode[]) => {
        quadtrees.push(data.map((n) => n.id));
        const tree = { visitAfter: () => tree, visit: () => tree };
        return tree;
      },
    };
    const simulation = createSimulation(
      d3,
      { nodes: fresh, links: freshLinks, linkKeys: new Set() },
      { centreStrength: 0.5, chargeStrength: -1, linkStrength: 1, linkDistance: 10 },
    );
    const strengths = () => freshLinks.map((l, i) => linkStrength(l, i));
    const reset = () => {
      chargeGroups.length = 0;
      collideGroups.length = 0;
      quadtrees.length = 0;
    };

    // r1 and r2 out of the window: only the rest repel and collide, the still pair push on them,
    // and the r1-r2 link has nothing to move.
    reset();
    simulation.freeze(new Set(["r1", "r2"]));
    expect(chargeGroups).toEqual([["h", "n1", "n2"]]);
    expect(collideGroups).toEqual([["h", "n1", "n2"]]);
    expect(quadtrees).toEqual([["r1", "r2"]]);
    expect(strengths()).toEqual([1 / 2, 1, 1 / 2, 0]);
    // Every force still runs on them, but they don't move.
    for (const n of fresh) {
      n.vx = 3;
      n.vy = 4;
    }
    forces.get("hold")!(1);
    expect(fresh.map((n) => [n.vx, n.vy])).toEqual([
      [3, 4],
      [3, 4],
      [3, 4],
      [0, 0],
      [0, 0],
    ]);

    // Hovering h, with n1 also asked to hold still: n1 is in the hovered neighbourhood, so it
    // moves, and the still nodes push only on the rest, of which none is left moving.
    simulation.isolate(new Set(focus));
    reset();
    simulation.freeze(new Set(["n1", "r1", "r2"]));
    expect(chargeGroups).toEqual([["h", "n1", "n2"]]);
    expect(quadtrees).toEqual([["r1", "r2"]]);
    expect(strengths()).toEqual([1, 1, 0, 0]);
    forces.get("hold")!(1);
    expect(fresh.find((n) => n.id === "n1")!.vx).toBe(3);

    // Letting go holds nothing still and joins everything again.
    simulation.isolate(new Set());
    reset();
    simulation.freeze(null);
    expect(chargeGroups).toEqual([["h", "n1", "n2", "r1", "r2"]]);
    expect(quadtrees).toEqual([]);
    expect(strengths()).toEqual([1 / 2, 1, 1 / 2, 1]);
  });

  it("pulls the hovered group towards the mouse and the rest towards the origin", () => {
    const at = (id: string, x: number, y: number): GraphNode => ({
      ...node(id),
      x,
      y,
      vx: 0,
      vy: 0,
    });
    const f = at("f", 10, 20);
    const r = at("r", 10, 20);
    const force = centreForce(0.5);
    force.initialize!([f, r], Math.random);

    // Nothing hovered: like d3's forceX(0) and forceY(0), vx += (0 - x) * strength * alpha.
    force(1);
    expect([f.vx, f.vy]).toEqual([-5, -10]);
    expect([r.vx, r.vy]).toEqual([-5, -10]);

    f.vx = f.vy = r.vx = r.vy = 0;
    force.setFocus(new Set(["f"]), [110, -80]);
    force(0.5);
    expect([f.vx, f.vy]).toEqual([25, -25]);
    expect([r.vx, r.vy]).toEqual([-2.5, -5]);

    // No usable centre, or no hovered group, goes back to the origin.
    for (const [ids, point] of [
      [new Set(["f"]), null],
      [new Set(["f"]), [Number.NaN, 0]],
      [new Set<string>(), [110, -80]],
    ] as [Set<string>, [number, number] | null][]) {
      f.vx = f.vy = 0;
      force.setFocus(ids, point);
      force(1);
      expect([f.vx, f.vy]).toEqual([-5, -10]);
    }
  });

  it("keeps a group's motion for a while after hovering, then eases it to a stop", () => {
    expect(settleFactor(0, 1000, 1000)).toBe(1);
    expect(settleFactor(1000, 1000, 1000)).toBe(1);
    expect(settleFactor(1500, 1000, 1000)).toBeCloseTo(0.5);
    expect(settleFactor(1250, 1000, 1000)).toBeGreaterThan(settleFactor(1750, 1000, 1000));
    expect(settleFactor(2000, 1000, 1000)).toBe(0);
    expect(settleFactor(60000, 1000, 1000)).toBe(0);
    // No fade stops it at once.
    expect(settleFactor(1001, 1000, 0)).toBe(0);
  });

  it("slows the hovered group and the rest down separately", () => {
    const moving = (id: string): GraphNode => ({ ...node(id), vx: 10, vy: -4 });
    const f = moving("f");
    const r = moving("r");
    const force = settleForce();
    force.initialize!([f, r], Math.random);

    // Left alone by default.
    force(1);
    expect([f.vx, f.vy, r.vx, r.vy]).toEqual([10, -4, 10, -4]);

    force.setFactors(new Set(["f"]), 0.5, 0);
    force(1);
    expect([f.vx, f.vy]).toEqual([5, -2]);
    expect([r.vx, r.vy]).toEqual([0, -0]);

    // With nothing hovered, every node is in the rest.
    f.vx = 10;
    force.setFactors(new Set(), 0, 1);
    force(1);
    expect(f.vx).toBe(10);
  });

  it("pushes strays in the hovered group back into the box, and nothing else", () => {
    const at = (id: string, x: number, y: number, pinned = false): GraphNode => ({
      ...node(id),
      x,
      y,
      vx: 0,
      vy: 0,
      fx: pinned ? x : null,
      fy: pinned ? y : null,
    });
    const out = at("out", -40, 130);
    const inside = at("inside", 50, 50);
    const pinnedOut = at("pinned", -100, -100, true);
    const rest = at("rest", -40, 130);
    const force = boundsForce(0.5);
    force.initialize!([out, inside, pinnedOut, rest], Math.random);
    const focusIds = new Set(["out", "inside", "pinned"]);

    // No box, no push.
    force(1);
    expect(force.outside()).toBe(false);
    expect([out.vx, out.vy]).toEqual([0, 0]);

    force.setBounds(focusIds, [0, 0, 100, 100]);
    expect(force.outside()).toBe(true);
    expect(force.outside(50)).toBe(false);
    // Not scaled by alpha, so it works once the physics has cooled.
    force(0);
    expect([out.vx, out.vy]).toEqual([20, -15]);
    expect([inside.vx, inside.vy, pinnedOut.vx, rest.vx]).toEqual([0, 0, 0, 0]);

    out.x = 0;
    out.y = 100;
    expect(force.outside()).toBe(false);

    // A box that isn't one, or no hovered group, turns it off.
    out.x = -40;
    for (const [ids, box] of [
      [focusIds, [0, 0, Number.NaN, 100]],
      [focusIds, [100, 0, 0, 100]],
      [new Set<string>(), [0, 0, 100, 100]],
    ] as [Set<string>, [number, number, number, number]][]) {
      force.setBounds(ids, box);
      expect(force.outside()).toBe(false);
    }
  });

  it("plans rings in view, near the hub, then rings out of sight for the rest", () => {
    // As many fit round a ring as its circumference over 40, as on a flat screen.
    const room = {
      inner: 60,
      shown: 200,
      hidden: 300,
      spacing: 30,
      fits: (r: number) => (2 * Math.PI * r) / 40,
    };
    const total = (rings: { count: number }[]) => rings.reduce((sum, ring) => sum + ring.count, 0);
    // Few: one ring, as small as fits them, but clear of the hub.
    expect(planRings(2, room)).toEqual([{ radius: 60, count: 2 }]);
    const one = planRings(20, room);
    expect(one.length).toBe(1);
    expect(one[0]!.count).toBe(20);
    expect(one[0]!.radius).toBeCloseTo((20 * 40) / (2 * Math.PI), 3);
    expect(room.fits(one[0]!.radius)).toBeGreaterThanOrEqual(20 - 1e-6);
    // Too many for one ring in view: one at the edge of what is shown, and rings `spacing` apart
    // inside it as far in as the hub allows, filled from the innermost out, each as full as fits.
    const radii = (rings: { radius: number }[]) => rings.map((ring) => Math.round(ring.radius));
    const many = planRings(60, room);
    expect(radii(many)).toEqual([80, 110, 140, 170]);
    expect(many.map((ring) => ring.count)).toEqual([12, 17, 21, 10]);
    // `next` sets how far apart rings in view are, but never less than `spacing`.
    expect(radii(planRings(70, { ...room, next: (r: number) => r + 70 }))).toEqual([
      60, 130, 200, 300,
    ]);
    expect(radii(planRings(60, { ...room, next: (r: number) => r + 1 }))).toEqual(radii(many));
    // Only room for the ring at the edge: it takes as many as fit there.
    expect(planRings(40, { ...room, next: (r: number) => r + 150 })[0]).toEqual({
      radius: 200,
      count: Math.floor(room.fits(200)),
    });
    // More than fit in view: the rest go out of sight, `spacing` apart round rings `spacing` apart,
    // past both `hidden` and a spacing beyond the edge of what is shown.
    const crowded = planRings(200, room);
    expect(radii(crowded).slice(0, 7)).toEqual([80, 110, 140, 170, 200, 300, 330]);
    expect(radii(planRings(200, { ...room, hidden: 0 }))[5]).toBe(230);
    expect(total(crowded)).toBe(200);
    for (const ring of crowded.slice(5)) {
      expect((2 * Math.PI * ring.radius) / ring.count).toBeGreaterThanOrEqual(30);
    }
    // No room between the hub and what is shown: the first ring sits clear of the hub anyway.
    expect(planRings(2, { ...room, inner: 250 })).toEqual([{ radius: 250, count: 2 }]);
    // Nothing to spread, or nothing to space them by.
    expect(planRings(0, room)).toEqual([]);
    expect(planRings(5, { ...room, spacing: 0 })).toEqual([]);
    expect(planRings(5, { ...room, inner: Number.NaN })).toEqual([]);
  });

  it("gives each neighbour an evenly spaced place, in the order they sit around the hub", () => {
    const hub = { x: 10, y: 10 };
    // Bunched on the right, a little above and below; one on the left.
    const around = (id: string, angle: number) => ({
      ...node(id),
      x: 10 + 50 * Math.cos(angle),
      y: 10 + 50 * Math.sin(angle),
    });
    const ns = [around("a", 0.1), around("b", Math.PI), around("c", -0.1), around("d", 0.3)];
    const slots = ringSlots(hub, ns, [4]);
    const angle = (id: string) => slots.get(id)!.angle;
    const turn = (a: number) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    // Quarter turns apart, in the same order round the hub as before.
    const order = ["b", "c", "a", "d"];
    for (let i = 0; i < 4; i++) {
      const next = order[(i + 1) % 4]!;
      expect(turn(angle(next) - angle(order[i]!))).toBeCloseTo(Math.PI / 2);
    }
    // Turned to sit as close as it can to where they were: none moves more than a quarter turn.
    for (const n of ns) {
      const was = Math.atan2(n.y - 10, n.x - 10);
      const moved = Math.abs(Math.atan2(Math.sin(angle(n.id) - was), Math.cos(angle(n.id) - was)));
      expect(moved).toBeLessThan(Math.PI / 2);
    }
    expect([...slots.values()].every((s) => s.ring === 0)).toBe(true);
    // Two rings of two: neighbours take turns, each ring spread evenly round the hub.
    const two = ringSlots(hub, ns, [2, 2]);
    const rings = order.map((id) => two.get(id)!.ring);
    for (let i = 0; i < 4; i++) {
      expect(rings[i]).not.toBe(rings[(i + 1) % 4]);
      const next = two.get(order[(i + 1) % 4]!)!.angle;
      expect(turn(next - two.get(order[i]!)!.angle)).toBeCloseTo(Math.PI / 2);
    }
    // Rings of different sizes: the inner ring's neighbours are evenly spaced round it, and the
    // outer ring's fall between them.
    const many = Array.from({ length: 9 }, (_, i) => around("m" + i, (i * 2 * Math.PI) / 9));
    const mixed = ringSlots(hub, many, [3, 6]);
    const inner = many.filter((n) => mixed.get(n.id)!.ring === 0);
    expect(inner.length).toBe(3);
    const angles = inner.map((n) => turn(mixed.get(n.id)!.angle)).sort((p, q) => p - q);
    expect(turn(angles[1]! - angles[0]!)).toBeCloseTo((2 * Math.PI) / 3);
    expect(turn(angles[2]! - angles[1]!)).toBeCloseTo((2 * Math.PI) / 3);
    // Never two inner-ring neighbours side by side.
    const ringOf = many.map((n) => mixed.get(n.id)!.ring);
    for (let i = 0; i < 9; i++) expect(ringOf[i]! + ringOf[(i + 1) % 9]!).toBeGreaterThan(0);
    expect(ringSlots(hub, [], [2]).size).toBe(0);
  });

  it("draws spread neighbours to their places round the hub, leaving pinned ones", () => {
    const at = (id: string, x: number, y: number, pinned = false): GraphNode => ({
      ...node(id),
      x,
      y,
      vx: 0,
      vy: 0,
      fx: pinned ? x : null,
      fy: pinned ? y : null,
    });
    const hub = at("hub", 0, 0, true);
    const a = at("a", 10, 0);
    const b = at("b", 0, 0);
    const pinnedB = at("pinned", 5, 5, true);
    const rest = at("rest", 3, 3);
    const force = ringForce(0.5);
    force.initialize!([hub, a, b, pinnedB, rest], Math.random);

    // No ring, no pull.
    force(1);
    expect(force.outside()).toBe(false);
    expect([a.vx, a.vy]).toEqual([0, 0]);

    const slots = new Map([
      ["a", { angle: 0, ring: 0 }],
      ["b", { angle: Math.PI / 2, ring: 1 }],
      ["pinned", { angle: Math.PI, ring: 0 }],
    ]);
    force.setRing(hub, slots, [100, 50]);
    expect(force.outside()).toBe(true);
    // Not scaled by alpha, so it works once the physics has cooled.
    force(0);
    expect([a.vx, a.vy]).toEqual([45, 0]);
    expect(b.vx).toBeCloseTo(0);
    expect(b.vy).toBeCloseTo(25);
    expect([hub.vx, pinnedB.vx, rest.vx, rest.vy]).toEqual([0, 0, 0, 0]);

    // In place: nothing left to do, and the places follow the hub.
    a.x = 100;
    b.x = 0;
    b.y = 50;
    expect(force.outside(1e-9)).toBe(false);
    hub.x = 20;
    expect(force.outside(10)).toBe(true);

    // No hub, no places, or a radius that isn't one turns it off.
    for (const [h, s, r] of [
      [null, slots, [100, 50]],
      [hub, new Map(), [100, 50]],
      [hub, slots, [Number.NaN, 50]],
      [hub, slots, []],
    ] as [GraphNode | null, Map<string, { angle: number; ring: number }>, number[]][]) {
      force.setRing(h, s, r);
      expect(force.outside()).toBe(false);
    }
  });

  it("runs a pairwise force separately inside each group", () => {
    const calls: string[][] = [];
    const force = partitionedForce(() => {
      let mine: GraphNode[] = [];
      const part = () => calls.push(mine.map((n) => n.id));
      part.initialize = (group: GraphNode[]) => {
        mine = group;
      };
      return part;
    });
    force.initialize!(nodes, Math.random);
    force(1);
    expect(calls).toEqual([["h", "n1", "n2", "r1", "r2"]]);

    calls.length = 0;
    force.setGroups(focusGroups(nodes, focus));
    force(1);
    expect(calls).toEqual([
      ["h", "n1", "n2"],
      ["r1", "r2"],
    ]);

    calls.length = 0;
    force.setGroups(null);
    force(1);
    expect(calls).toEqual([["h", "n1", "n2", "r1", "r2"]]);
  });
});

describe("labels", () => {
  it("grow more slowly than their nodes once magnified", () => {
    expect(labelScale(0.5)).toBe(0.5);
    expect(labelScale(4)).toBe(2);
  });

  it("stay inside the canvas", () => {
    const corner = renderNode("corner", 5, 295, red);
    const input: SceneInput = {
      ...setup(),
      nodes: [corner],
      links: [],
      bounds: { width: 400, height: 300, padding: 4 },
    };
    const scene = buildScene(input);
    const d = scene.labels.view();
    expect(scene.labels.count).toBe(1);
    expect(d[0]).toBe(4);
    expect(d[1]! + d[3]!).toBeLessThanOrEqual(296);
    expect(d[1]!).toBeLessThan(295);
  });

  it("go with a node that is off the canvas, rather than sliding in", () => {
    const bounds = { width: 400, height: 300, padding: 4 };
    // Wholly past the right edge and the top; one just touching the edge keeps its label.
    const gone = [renderNode("right", 420, 150, red), renderNode("top", 200, -15, red)];
    const touching = renderNode("edge", 405, 150, red);
    const scene = buildScene({ ...setup(), nodes: [...gone, touching], links: [], bounds });
    expect(scene.labels.count).toBe(1);
    expect(scene.labels.view()[0]).toBeLessThan(400);
  });
});

describe("InstanceBuffer", () => {
  it("grows and keeps existing records", () => {
    const buf = new InstanceBuffer(2, 1);
    for (let i = 0; i < 10; i++) {
      const o = buf.alloc();
      buf.data[o] = i;
      buf.data[o + 1] = -i;
    }
    expect(buf.count).toBe(10);
    expect(Array.from(buf.view())).toEqual(Array.from({ length: 10 }, (_, i) => [i, -i]).flat());
    buf.reset();
    expect(buf.view().length).toBe(0);
  });
});

describe("fieldBounds", () => {
  function field(...shapes: [number, number, number, number, number, number][]) {
    const buf = new InstanceBuffer(FIELD_STRIDE);
    for (const [x0, y0, x1, y1, r0, r1] of shapes) {
      const o = buf.alloc();
      buf.data.set([1, x0, y0, x1, y1, r0, r1], o);
    }
    return buf;
  }

  it("is null with no shapes", () => {
    expect(fieldBounds(field(), 10)).toBeNull();
  });

  it("holds every segment grown by its larger radius and the pad", () => {
    const buf = field([10, 20, 50, 5, 2, 6], [30, 40, 30, 40, 4, 4]);
    // Left: 10 - 6 - 3; top: 5 - 6 - 3; right: 50 + 6 + 3; bottom: 40 + 4 + 3.
    expect(fieldBounds(buf, 3)).toEqual([1, -4, 59, 47]);
  });

  it("grows each shape by at least `minRadius`", () => {
    expect(fieldBounds(field([0, 0, 10, 0, 1, 1]), 2, 5)).toEqual([-7, -7, 17, 7]);
  });
});

describe("packShelves", () => {
  it("packs boxes into rows without overlap or overflow", () => {
    const widths = [50, 30, 80, 20, 60, 70];
    const heights = [10, 12, 10, 8, 12, 10];
    const p = packShelves(widths, heights, 100);
    expect(p.width).toBeLessThanOrEqual(100);
    for (let i = 0; i < widths.length; i++) {
      expect(p.x[i]! + widths[i]!).toBeLessThanOrEqual(100);
      expect(p.y[i]! + heights[i]!).toBeLessThanOrEqual(p.height);
      for (let j = i + 1; j < widths.length; j++) {
        const overlap =
          p.x[i]! < p.x[j]! + widths[j]! &&
          p.x[j]! < p.x[i]! + widths[i]! &&
          p.y[i]! < p.y[j]! + heights[j]! &&
          p.y[j]! < p.y[i]! + heights[i]!;
        expect(overlap).toBe(false);
      }
    }
  });
});

describe("cells", () => {
  const cells = { organicStyle: "cells" as const, cellSize: 6 };
  const records = (buf: InstanceBuffer, stride: number) =>
    Array.from({ length: buf.count }, (_v, i) =>
      Array.from(buf.data.subarray(i * stride, (i + 1) * stride)),
    );

  it("grows each node's blob into a light cell, and records the cells for the walls", () => {
    const scene = buildScene(setup(cells));
    expect(scene.membrane).toEqual({
      style: "cells",
      blend: BASE_BLEND_PX,
      edgeWidth: 0.5,
      wall: [...palette.light, 1],
    });
    const layer = scene.layers[BACKGROUND];
    // a, b (radius 20) and c, each reaching cellSize past its node, then the two drawn links.
    const field = records(layer.field, FIELD_STRIDE);
    expect(field.length).toBe(5);
    expect(field.slice(0, 3).map((r) => r[5])).toEqual([16, 26, 16]);
    // A node's cell is light grey, tinted a little towards the node's own colour.
    const tinted = mixRgb(palette.lightgray, red, CELL_TINT);
    expect(field[0]!.slice(7, 10).map((v) => +v.toFixed(5))).toEqual(
      tinted.map((v) => +v.toFixed(5)),
    );
    // Links are unchanged: they flare from the node itself, not its cell.
    expect(field[3]!.slice(5, 7)).toEqual([5.5, 11]);
    expect(records(layer.cells, CELL_STRIDE)).toEqual([
      [0, 0, 16, 0],
      [100, 0, 26, 0],
      [0, 100, 16, 0],
    ]);
    expect(layer.lines.count).toBe(0);
  });

  it("defaults to cells DEFAULT_CELL_PX past their nodes, shrinking as they vanish", () => {
    const input = setup({ organicStyle: "cells" });
    input.nodes[0]!.screen.visibility = 0.5;
    const c = buildScene(input).layers[BACKGROUND].cells;
    expect([c.data[2], c.data[CELL_STRIDE + 2]]).toEqual([
      (10 + DEFAULT_CELL_PX) * 0.5,
      20 + DEFAULT_CELL_PX,
    ]);
  });

  it("puts cells in every layer their membrane is drawn in", () => {
    const input = setup(cells);
    applyHover(input.nodes, input.links, "c");
    stepHighlight(input.nodes, input.links, 1);
    applyHover(input.nodes, input.links, null);
    input.hoveredId = null;
    stepHighlight(input.nodes, input.links, 0.5);
    const scene = buildScene(input);
    const xs = (index: number) => records(scene.layers[index]!.cells, CELL_STRIDE).map((r) => r[0]);
    // b and c recede, and fade back into the background with a.
    expect(xs(RECEDING)).toEqual([100, 0]);
    expect(xs(BACKGROUND)).toEqual([0, 100, 0]);
    expect(scene.layers[HIGHLIGHT].cells.count).toBe(0);
  });

  it("keeps plain goo unless asked, and clears the cells when a reused scene stops using them", () => {
    const goo = buildScene(setup());
    expect(goo.membrane!.style).toBe("goo");
    expect(goo.layers[BACKGROUND].cells.count).toBe(0);
    expect(records(goo.layers[BACKGROUND].field, FIELD_STRIDE)[0]![5]).toBe(10);
    const scene = buildScene(setup(cells));
    buildScene(setup({ ...cells, organic: false }), scene);
    expect(scene.membrane).toBeNull();
    expect(scene.layers[BACKGROUND].cells.count).toBe(0);
  });

  it("draws walls in the page colour on a light theme and as a darker film on a dark one", () => {
    const sage = { ...palette, light: parseRgb("#E3E7CF"), dark: parseRgb("#3D2836") };
    expect(wallTint(sage)).toEqual([...sage.light, 1]);
    const forest = { ...palette, light: parseRgb("#141F17"), dark: parseRgb("#F1EBC9") };
    expect(wallTint(forest)).toEqual(DARK_THEME_WALL);
  });
});
