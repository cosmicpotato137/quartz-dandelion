import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Element, ElementContent, Root } from "hast";
import type { BuildCtx, ProcessedContent } from "@quartz-community/types";
import { describe, expect, it } from "vitest";
import {
  GraphExternalLinks,
  buildLinkImagesIndex,
  collectExternalLinks,
  collectLinkImages,
  linkTarget,
  resolveImageSrc,
} from "../src/emitter";
import {
  centredSquare,
  fitRadius,
  imageLayerSize,
  loadImage,
  opaqueBounds,
  pictureExtent,
  sizedSvg,
} from "../src/components/scripts/images";
import { buildGraphModel } from "../src/components/scripts/layout";
import { nodeRadius } from "../src/components/scripts/obsidian";
import {
  BACKGROUND,
  NODE_STRIDE,
  SHAPE_DIAMOND,
  SHAPE_DISC,
  buildScene,
  type RenderNode,
  type SceneInput,
} from "../src/components/scripts/scene";

function a(href: string, props: Record<string, unknown>, ...children: ElementContent[]): Element {
  return { type: "element", tagName: "a", properties: { href, ...props }, children };
}

function img(src: string, alt?: string): Element {
  const properties: Record<string, string> = { src };
  if (alt !== undefined) properties.alt = alt;
  return { type: "element", tagName: "img", properties, children: [] };
}

function text(value: string): ElementContent {
  return { type: "text", value };
}

function page(...children: Element[]): Root {
  return { type: "root", children: [{ type: "element", tagName: "p", properties: {}, children }] };
}

function content(slug: string, tree: Root, data: Record<string, unknown> = {}): ProcessedContent {
  return [tree, { data: { slug, ...data } }] as unknown as ProcessedContent;
}

describe("resolveImageSrc", () => {
  it("resolves Quartz's page-relative paths from the site root", () => {
    expect(resolveImageSrc("../assets/cover.png", "notes/book")).toBe("assets/cover.png");
    expect(resolveImageSrc("./cover.png", "notes/book")).toBe("notes/cover.png");
    // A folder's index page sits at the folder.
    expect(resolveImageSrc("../img/a.png", "notes/index")).toBe("img/a.png");
    expect(resolveImageSrc("./img/a.png", "index")).toBe("img/a.png");
    expect(resolveImageSrc("./my image.png?v=2", "a")).toBe("my%20image.png?v=2");
  });

  it("keeps http(s) images and drops other schemes", () => {
    expect(resolveImageSrc("https://example.com/a.png", "a")).toBe("https://example.com/a.png");
    expect(resolveImageSrc("data:image/png;base64,AAAA", "a")).toBeNull();
    expect(resolveImageSrc("//cdn.example.com/a.png", "a")).toBeNull();
    expect(resolveImageSrc("  ", "a")).toBeNull();
  });
});

describe("linkTarget", () => {
  it("uses the full slug the link crawler records, simplified as the graph keys pages", () => {
    expect(linkTarget(a("./book", { "data-slug": "notes/book" }), "notes/a")).toBe("notes/book");
    expect(linkTarget(a("../", { "data-slug": "index" }), "notes/a")).toBe("/");
    expect(linkTarget(a("./sub/", { dataSlug: "notes/sub/index" }), "notes/a")).toBe("notes/sub/");
  });

  it("resolves the href when there is no data-slug", () => {
    expect(linkTarget(a("./book#part", {}), "notes/a")).toBe("notes/book");
    expect(linkTarget(a("../other/", {}), "notes/a")).toBe("other/");
    expect(linkTarget(a("./my%20page", {}), "a")).toBe("my page");
  });

  it("keys external links by URL without the fragment, and skips anchors and other schemes", () => {
    expect(linkTarget(a("https://example.com/x#y", {}), "a")).toBe("https://example.com/x");
    expect(linkTarget(a("#heading", {}), "a")).toBeNull();
    expect(linkTarget(a("mailto:me@example.com", {}), "a")).toBeNull();
  });
});

describe("collectLinkImages", () => {
  it("finds links with an image inside, first link per target", () => {
    const wrapper: Element = {
      type: "element",
      tagName: "span",
      properties: {},
      children: [img("../covers/b.png")],
    };
    const tree = page(
      a("./b", { "data-slug": "notes/b" }, wrapper),
      a("./b", { "data-slug": "notes/b" }, img("../covers/other.png")),
      a("https://example.com", {}, img("https://example.com/logo.svg"), text("Example")),
      a("./c", { "data-slug": "notes/c" }, text("no image")),
      a("./d", { "data-slug": "notes/d" }, img("data:image/png;base64,AAAA")),
    );
    expect(Object.fromEntries(collectLinkImages(tree, "notes/a"))).toEqual({
      "notes/b": "covers/b.png",
      "https://example.com": "https://example.com/logo.svg",
    });
  });

  it("labels an image-only external link with the image's alt text", () => {
    const tree = page(
      a("https://example.com", {}, img("logo.png", "Example logo")),
      a("https://other.example/page", {}, img("logo.png")),
    );
    expect(collectExternalLinks(tree)).toEqual([
      { url: "https://example.com", text: "Example logo" },
      { url: "https://other.example/page", text: "other.example/page" },
    ]);
  });
});

describe("buildLinkImagesIndex", () => {
  it("keeps the first page's image for each node and skips unlisted pages", () => {
    const index = buildLinkImagesIndex([
      content("hidden", page(a("./b", { "data-slug": "b" }, img("./secret.png"))), {
        unlisted: true,
      }),
      content("a", page(a("./b", { "data-slug": "b" }, img("./first.png")))),
      content("c", page(a("./b", { "data-slug": "b" }, img("./second.png")))),
      content("d", page(a("./constructor", { "data-slug": "constructor" }, img("./x.png")))),
    ]);
    expect(index).toEqual({ b: "first.png", constructor: "x.png" });
  });
});

describe("GraphExternalLinks emitter, link images", () => {
  it("writes static/graphLinkImages.json, and only that when external links are off", async () => {
    const output = await mkdtemp(path.join(os.tmpdir(), "graph-images-"));
    try {
      const plugin = GraphExternalLinks({
        localGraph: { showExternalLinks: false },
        globalGraph: { showExternalLinks: false },
      });
      const ctx = { argv: { output } } as unknown as BuildCtx;
      const written = await plugin.emit(
        ctx,
        [content("index", page(a("./b", { "data-slug": "b" }, img("./b.png"))))],
        { css: [], js: [], additionalHead: [] },
      );
      const file = path.join(output, "static", "graphLinkImages.json");
      // Besides the graph settings, which are always written.
      expect(written).toEqual([path.join(output, "static", "graphConfig.json"), file]);
      expect(JSON.parse(await readFile(file, "utf8"))).toEqual({ b: "b.png" });
    } finally {
      await rm(output, { recursive: true, force: true });
    }
  });
});

describe("buildGraphModel with link images", () => {
  const data = new Map([
    ["a", { title: "A", links: ["b", "c"] }],
    ["b", { title: "B", links: [] }],
    ["c", { title: "C", links: [] }],
  ]);
  const input = {
    data,
    externalLinks: { a: [{ url: "https://example.com", text: "Example" }] },
    slug: "a",
    depth: -1,
    showTags: false,
    removeTags: [],
    nodeSize: 1,
  };

  it("gives nodes their image and makes them imageSize times bigger", () => {
    const model = buildGraphModel({
      ...input,
      linkImages: { b: "covers/b.png", "https://example.com": "https://example.com/logo.png" },
      imageSize: 2,
    });
    const byId = new Map(model.nodes.map((n) => [n.id, n]));
    expect(byId.get("b")!.image).toBe("covers/b.png");
    expect(byId.get("b")!.radius).toBe(2 * nodeRadius(1, 1));
    expect(byId.get("https://example.com")!.image).toBe("https://example.com/logo.png");
    expect(byId.get("c")!.image).toBeUndefined();
    expect(byId.get("c")!.radius).toBe(nodeRadius(1, 1));
  });

  it("ignores images for nodes not in the graph, inherited keys and empty values", () => {
    const model = buildGraphModel({
      ...input,
      linkImages: { missing: "x.png", c: "" },
    });
    expect(model.nodes.every((n) => n.image === undefined)).toBe(true);
    // A page whose slug is an Object.prototype key gets no image from an empty index.
    const withProto = new Map([...data, ["constructor", { title: "Constructor", links: ["a"] }]]);
    const plain = buildGraphModel({ ...input, data: withProto, linkImages: {} });
    expect(plain.nodes.find((n) => n.id === "constructor")!.image).toBeUndefined();
  });
});

describe("image layers", () => {
  it("crops images to their centred square", () => {
    expect(centredSquare({ x: 0, y: 0, width: 200, height: 100 })).toEqual({
      x: 50,
      y: 0,
      width: 100,
      height: 100,
    });
    expect(centredSquare({ x: 0, y: 0, width: 60, height: 90 })).toEqual({
      x: 0,
      y: 15,
      width: 60,
      height: 60,
    });
    expect(centredSquare({ x: 10, y: 20, width: 30, height: 50 })).toEqual({
      x: 10,
      y: 30,
      width: 30,
      height: 30,
    });
  });

  it("finds the visible part of an image inside its transparent margin", () => {
    // 6 x 4 pixels, transparent but for a 2 x 2 block off to one side and one faint pixel.
    const w = 6;
    const h = 4;
    const data = new Uint8ClampedArray(w * h * 4);
    const set = (x: number, y: number, a: number) => (data[(y * w + x) * 4 + 3] = a);
    set(3, 1, 255);
    set(4, 1, 255);
    set(3, 2, 200);
    set(4, 2, 255);
    set(0, 0, 5);
    expect(opaqueBounds(data, w, h)).toEqual({ x: 3, y: 1, width: 2, height: 2 });
    // Off centre in the image, the picture is centred in its node once cropped to it.
    expect(centredSquare(opaqueBounds(data, w, h)!)).toEqual({ x: 3, y: 1, width: 2, height: 2 });
    expect(opaqueBounds(new Uint8ClampedArray(w * h * 4), w, h)).toBeNull();
    const opaque = new Uint8ClampedArray(w * h * 4).fill(255);
    expect(opaqueBounds(opaque, w, h)).toEqual({ x: 0, y: 0, width: w, height: h });
  });

  it("sizes layers in powers of two for the biggest image on screen", () => {
    expect(imageLayerSize(40, 2)).toBe(256);
    expect(imageLayerSize(20, 2)).toBe(128);
    expect(imageLayerSize(5, 1)).toBe(32);
    expect(imageLayerSize(400, 2)).toBe(256);
    // So many images that they would outgrow one 4096 x 4096 texture get smaller layers.
    expect(imageLayerSize(400, 2, 256)).toBe(256);
    expect(imageLayerSize(400, 2, 300)).toBe(128);
    expect(imageLayerSize(400, 2, 100000)).toBe(32);
  });
});

describe("sizedSvg", () => {
  const root = (svg: string) => /<svg[^>]*>/.exec(svg)![0];
  const size = (svg: string) => {
    const tag = root(svg);
    return [/\swidth="([^"]*)"/.exec(tag)?.[1], /\sheight="([^"]*)"/.exec(tag)?.[1]];
  };

  it("gives an SVG with only a viewBox the viewBox's shape", () => {
    expect(size(sizedSvg('<svg viewBox="0 0 128 128"><path d="M0 0"/></svg>')!)).toEqual([
      "512",
      "512",
    ]);
    expect(size(sizedSvg('<svg viewBox="0 0 200 100"/>')!)).toEqual(["512", "256"]);
    expect(size(sizedSvg('<svg viewBox="-5,-5 50 100"/>')!)).toEqual(["256", "512"]);
    // A relative size says nothing about its shape, so it is replaced too.
    expect(size(sizedSvg('<svg width="100%" height="100%" viewBox="0 0 10 20"/>')!)).toEqual([
      "256",
      "512",
    ]);
  });

  it("works out a missing width or height from the viewBox", () => {
    expect(size(sizedSvg('<svg viewBox="0 0 128 64" width="40">x</svg>')!)).toEqual(["40", "20"]);
    expect(size(sizedSvg("<svg viewBox='0 0 128 64' height='1in'/>")!)).toEqual(["192", "96"]);
  });

  it("leaves a sized SVG alone, and sizes one with nothing to go on as browsers do", () => {
    const sized = '<svg width="64" height="64" stroke-width="2"><g/></svg>';
    expect(sizedSvg(sized)).toBe(sized);
    expect(size(sizedSvg('<svg width="2499"><g/></svg>')!)).toEqual(["2499", "150"]);
    expect(size(sizedSvg("<svg><g/></svg>")!)).toEqual(["300", "150"]);
  });

  it("finds the root element past the prologue, and changes nothing else", () => {
    const text =
      '<?xml version="1.0"?>\n<!-- an <svg width="1"> in a comment -->\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" stroke-width="3" data-x=\'a>b\' viewBox="0 0 4 2">' +
      '<svg width="9" height="9"/></svg>';
    const out = sizedSvg(text)!;
    expect(
      out.startsWith('<?xml version="1.0"?>\n<!-- an <svg width="1"> in a comment -->\n'),
    ).toBe(true);
    expect(out).toContain(
      '<svg width="512" height="256" xmlns="http://www.w3.org/2000/svg" stroke-width="3" ' +
        "data-x='a>b' viewBox=\"0 0 4 2\">",
    );
    expect(out.endsWith('<svg width="9" height="9"/></svg>')).toBe(true);
    expect(sizedSvg("<html><body>no picture</body></html>")).toBeNull();
  });
});

describe("fitting a picture in its node", () => {
  // An 8 x 8 image with a visible 4 x 2 bar in it, at (2, 3).
  const w = 8;
  const h = 8;
  const bar = new Uint8ClampedArray(w * h * 4);
  for (let y = 3; y < 5; y++) for (let x = 2; x < 6; x++) bar[(y * w + x) * 4 + 3] = 255;

  it("measures how far a picture reaches from its middle, as each shape measures it", () => {
    const disc = pictureExtent(bar, w, h, "disc")!;
    expect(disc.bounds).toEqual({ x: 2, y: 3, width: 4, height: 2 });
    expect(disc.cover).toBe(1);
    // To its corners: 2 across and 1 down from its middle.
    expect(disc.reach).toBeCloseTo(Math.hypot(2, 1));
    expect(pictureExtent(bar, w, h, "diamond")!.reach).toBeCloseTo(3);
    // A ring of pixels covers little of its bounds: a logo rather than a photo.
    const ring = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < 8; i++) {
      ring[(0 * w + i) * 4 + 3] = 255;
      ring[(7 * w + i) * 4 + 3] = 255;
      ring[(i * w + 0) * 4 + 3] = 255;
      ring[(i * w + 7) * 4 + 3] = 255;
    }
    expect(pictureExtent(ring, w, h, "disc")!.cover).toBeCloseTo(28 / 64);
    expect(pictureExtent(new Uint8ClampedArray(w * h * 4), w, h, "disc")).toBeNull();
  });

  it("fits pictures inside the ring, a disc's with a margin", () => {
    expect(fitRadius({ shape: "disc", ring: 0.12 })).toBeCloseTo(0.94 * 0.9);
    expect(fitRadius({ shape: "diamond", ring: 0.12 })).toBeCloseTo(1 - 0.12 / Math.SQRT2);
    expect(fitRadius({ shape: "disc", ring: 0 })).toBeCloseTo(0.9);
  });
});

describe("loadImage", () => {
  it("draws an SVG from a copy that has its own size", async () => {
    const svg = '<svg viewBox="0 0 100 50"><rect width="100" height="50"/></svg>';
    const blobs: Blob[] = [];
    const sources: string[] = [];
    const saved = {
      fetch: globalThis.fetch,
      Image: (globalThis as Record<string, unknown>)["Image"],
      create: URL.createObjectURL,
    };
    globalThis.fetch = (async () =>
      new Response(new Blob([svg], { type: "image/svg+xml" }))) as typeof fetch;
    URL.createObjectURL = (blob: Blob) => {
      blobs.push(blob);
      return "blob:test/" + blobs.length;
    };
    (globalThis as Record<string, unknown>)["Image"] = class {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      crossOrigin: string | null = null;
      decoding = "";
      set src(value: string) {
        sources.push(value);
        setTimeout(() => this.onload?.(), 0);
      }
    };
    try {
      const image = (await loadImage("https://example.com/logo.svg?v=1")) as unknown as {
        crossOrigin: string | null;
      };
      expect(image).not.toBeNull();
      expect(sources).toEqual(["blob:test/1"]);
      // Drawn from this page's own blob, so it needs no CORS of its own.
      expect(image.crossOrigin).toBeNull();
      const text = await blobs[0]!.text();
      expect(text).toContain('<svg width="512" height="256" viewBox="0 0 100 50">');
      // Cached: the same URL isn't fetched again.
      await loadImage("https://example.com/logo.svg?v=1");
      expect(sources.length).toBe(1);
    } finally {
      globalThis.fetch = saved.fetch;
      (globalThis as Record<string, unknown>)["Image"] = saved.Image;
      URL.createObjectURL = saved.create;
    }
  });
});

describe("buildScene with image nodes", () => {
  function node(id: string, x: number, image: RenderNode["imageLayer"]): RenderNode {
    return {
      sim: { id, x, y: 0, radius: 10 },
      screen: { x, y: 0, scale: 1, visibility: 1, labelRange: 1 },
      shape: SHAPE_DISC,
      fill: [1, 1, 1],
      stroke: [1, 0, 0],
      strokeFactor: 0.12,
      label: { u0: 0, v0: 0, u1: 0.5, v1: 0.1, w: 40, h: 12 },
      imageLayer: image,
      active: false,
    };
  }

  function input(nodes: RenderNode[]): SceneInput {
    return {
      nodes,
      links: [],
      hoveredId: null,
      options: {
        organic: false,
        organicBlend: 1,
        organicGlow: 0,
        linkThickness: 1,
        arrows: false,
        textFadeThreshold: -10,
        focusOnHover: true,
      },
      palette: {
        gray: [0.5, 0.5, 0.5],
        lightgray: [0.8, 0.8, 0.8],
        light: [1, 1, 1],
        dark: [0, 0, 0],
      },
    };
  }

  it("writes the image layer into the node record and draws no label for it", () => {
    const scene = buildScene(
      input([node("plain", 0, null), node("image", 50, 3), node("first", 100, 0)]),
    );
    const d = scene.layers[BACKGROUND].nodes.data;
    expect(scene.layers[BACKGROUND].nodes.count).toBe(3);
    expect(d[13]).toBe(-1);
    expect(d[NODE_STRIDE + 13]).toBe(3);
    // Layer 0 is an image too.
    expect(d[2 * NODE_STRIDE + 13]).toBe(0);
    // Only the plain node is labelled.
    expect(scene.labels.count).toBe(1);
    expect(scene.labels.data[0]).toBe(-20);
  });

  it("keeps an external link's diamond under its image", () => {
    const diamond = { ...node("https://example.com", 0, 1), shape: SHAPE_DIAMOND };
    const d = buildScene(input([diamond])).layers[BACKGROUND].nodes.data;
    expect(d[3]).toBe(SHAPE_DIAMOND);
    expect(d[13]).toBe(1);
  });

  it("dims an image node's image with the rest of the graph", () => {
    const nodes = [node("a", 0, 0), node("b", 50, null)];
    const scene = buildScene({ ...input(nodes), hoveredId: "b", hoverAmount: 1 });
    const d = scene.layers[BACKGROUND].nodes.data;
    expect(d[0]).toBe(0);
    expect(d[12]).toBeCloseTo(0.8);
  });
});
