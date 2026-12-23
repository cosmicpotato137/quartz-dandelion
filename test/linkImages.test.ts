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
import { coverSquare, imageCellSize, imageGrid } from "../src/components/scripts/images";
import { buildGraphModel } from "../src/components/scripts/layout";
import { nodeRadius } from "../src/components/scripts/obsidian";
import {
  BACKGROUND,
  NODE_STRIDE,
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
      expect(written).toEqual([file]);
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

describe("image atlas layout", () => {
  it("crops images to their centred square", () => {
    expect(coverSquare(200, 100)).toEqual({ x: 50, y: 0, width: 100, height: 100 });
    expect(coverSquare(60, 90)).toEqual({ x: 0, y: 15, width: 60, height: 60 });
  });

  it("lays images out in a square grid that fits the texture", () => {
    expect(imageGrid(0, 128, 4096, 2)).toBeNull();
    expect(imageGrid(5, 128, 4096, 2)).toEqual({ columns: 3, rows: 2, cell: 132 });
    // 100 images of 256 would need 2600 pixels; a 1024 texture fits cells of 102.
    expect(imageGrid(100, 256, 1024, 2)).toEqual({ columns: 10, rows: 10, cell: 102 });
  });

  it("sizes cells for the biggest image on screen", () => {
    expect(imageCellSize(40, 2)).toBe(160);
    expect(imageCellSize(5, 1)).toBe(32);
    expect(imageCellSize(400, 2)).toBe(256);
  });
});

describe("buildScene with image nodes", () => {
  function node(id: string, x: number, image: RenderNode["image"]): RenderNode {
    return {
      sim: { id, x, y: 0, radius: 10 },
      screen: { x, y: 0, scale: 1, visibility: 1, labelRange: 1 },
      shape: SHAPE_DISC,
      fill: [1, 1, 1],
      stroke: [1, 0, 0],
      strokeFactor: 0.12,
      label: { u0: 0, v0: 0, u1: 0.5, v1: 0.1, w: 40, h: 12 },
      image,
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

  it("writes the image rect into the node record and draws no label for it", () => {
    const rect = { u0: 0.25, v0: 0.5, u1: 0.5, v1: 0.75 };
    const scene = buildScene(input([node("plain", 0, null), node("image", 50, rect)]));
    const d = scene.layers[BACKGROUND].nodes.data;
    expect(scene.layers[BACKGROUND].nodes.count).toBe(2);
    expect(Array.from(d.subarray(13, 17))).toEqual([0, 0, 0, 0]);
    expect(Array.from(d.subarray(NODE_STRIDE + 13, NODE_STRIDE + 17))).toEqual([
      0.25, 0.5, 0.5, 0.75,
    ]);
    // Only the plain node is labelled.
    expect(scene.labels.count).toBe(1);
    expect(scene.labels.data[0]).toBe(-20);
  });

  it("dims an image node's image with the rest of the graph", () => {
    const rect = { u0: 0, v0: 0, u1: 1, v1: 1 };
    const nodes = [node("a", 0, rect), node("b", 50, null)];
    const scene = buildScene({ ...input(nodes), hoveredId: "b", hoverAmount: 1 });
    const d = scene.layers[BACKGROUND].nodes.data;
    expect(d[0]).toBe(0);
    expect(d[12]).toBeCloseTo(0.8);
  });
});
