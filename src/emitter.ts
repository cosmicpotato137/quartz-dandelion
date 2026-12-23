import fs from "node:fs/promises";
import path from "node:path";
import type { Element, ElementContent, Root, RootContent } from "hast";
import type {
  BuildCtx,
  FilePath,
  ProcessedContent,
  QuartzEmitterPlugin,
} from "@quartz-community/types";
import { joinSegments, simplifySlug } from "@quartz-community/utils";
import { resolveGraphOptions, type GraphOptions } from "./components/Graph";

/** Where the emitter writes the external links, relative to the output directory. */
export const externalLinksSlug = "static/graphExternalLinks";

export interface ExternalLink {
  /** The link's URL, without its `#fragment`. */
  url: string;
  /** The link text, used as the node's label. */
  text: string;
}

/** External links of each page, keyed by full slug. Pages without any are left out. */
export type ExternalLinksIndex = Record<string, ExternalLink[]>;

/**
 * Where the emitter writes the local and global graph settings (as the Graph component draws them
 * with), relative to the output directory: graphs drawn through the scripting API can start from
 * them, so they look and behave exactly like the site's own.
 */
export const graphConfigSlug = "static/graphConfig";

/** Where the emitter writes the link images, relative to the output directory. */
export const linkImagesSlug = "static/graphLinkImages";

/**
 * The image to draw as each node that some page links to with an image inside the link, keyed by
 * the node's ID: a page's simplified slug, or an external link's URL without its `#fragment`.
 * Images are http(s) URLs, or paths from the site root without a leading slash.
 */
export type LinkImagesIndex = Record<string, string>;

const httpUrl = /^https?:\/\//i;
// Any URL scheme ("mailto:", "data:", ...), or a protocol-relative URL.
const otherScheme = /^([a-z][a-z\d+\-.]*:|\/\/)/i;
// Page-relative paths are resolved against the page's URL, as Quartz's link crawler does.
function pageUrl(slug: string): string {
  return "https://quartz.invalid/" + simplifySlug(slug).replace(/^\/+/, "");
}

function textContent(node: Element | ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return "";
  return node.children.map(textContent).join("");
}

function fallbackLabel(url: string): string {
  try {
    const parsed = new URL(url);
    return (parsed.hostname + parsed.pathname).replace(/\/+$/, "");
  } catch (_err) {
    return url;
  }
}

function visitElements(nodes: RootContent[], fn: (el: Element) => void) {
  for (const node of nodes) {
    if (node.type !== "element") continue;
    fn(node);
    visitElements(node.children, fn);
  }
}

/** The first `<img>` with a `src` inside `el`, or null. */
function firstImage(el: Element): Element | null {
  for (const child of el.children) {
    if (child.type !== "element") continue;
    if (child.tagName === "img" && typeof child.properties?.src === "string") return child;
    const nested = firstImage(child);
    if (nested) return nested;
  }
  return null;
}

/** The alt text of the first image inside `el`, or "". */
function imageAlt(el: Element): string {
  const alt = firstImage(el)?.properties?.alt;
  return typeof alt === "string" ? alt.replace(/\s+/g, " ").trim() : "";
}

/**
 * Where an image `src` on the page at `slug` points, as the graph loads it: http(s) URLs as they
 * are, and relative paths (Quartz makes them relative to the page) from the site root, without a
 * leading slash. Null for any other scheme, such as `data:`.
 */
export function resolveImageSrc(src: string, slug: string): string | null {
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (httpUrl.test(trimmed)) return trimmed;
  if (otherScheme.test(trimmed)) return null;
  const url = new URL(trimmed, pageUrl(slug));
  const path = url.pathname.replace(/^\/+/, "");
  return path ? path + url.search : null;
}

/**
 * The graph node an `<a>` on the page at `slug` points to: an http(s) URL without its fragment, or
 * the simplified slug of an internal page. Null for anchors, other schemes and empty links.
 */
export function linkTarget(el: Element, slug: string): string | null {
  const href = el.properties?.href;
  if (typeof href !== "string" || href === "" || href.startsWith("#")) return null;
  if (httpUrl.test(href)) return href.split("#")[0] ?? href;
  if (otherScheme.test(href)) return null;
  // Quartz's link crawler records the full slug of every internal link it resolves.
  const dataSlug = el.properties?.["data-slug"] ?? el.properties?.dataSlug;
  let full: string;
  if (typeof dataSlug === "string" && dataSlug !== "") {
    full = dataSlug;
  } else {
    const url = new URL(href, pageUrl(slug));
    let pathname = url.pathname;
    if (pathname.endsWith("/")) pathname += "index";
    try {
      full = decodeURIComponent(pathname.replace(/^\/+/, ""));
    } catch (_err) {
      return null;
    }
  }
  // The graph keys pages by simplified slug, as the content index is ("/" for the home page).
  return simplifySlug(full);
}

/**
 * The links in a page with an image inside them: each link's target node (see `linkTarget`) and
 * the first such image (see `resolveImageSrc`), first link per target.
 */
export function collectLinkImages(tree: Root, slug: string): Map<string, string> {
  const images = new Map<string, string>();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const img = firstImage(el);
    if (!img) return;
    const target = linkTarget(el, slug);
    if (target === null || images.has(target)) return;
    const src = resolveImageSrc(String(img.properties?.src), slug);
    if (src !== null) images.set(target, src);
  });
  return images;
}

/** Gathers the link images of every listed page. The first page to give a node an image wins. */
export function buildLinkImagesIndex(content: ProcessedContent[]): LinkImagesIndex {
  const index: LinkImagesIndex = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if ((data as { unlisted?: unknown }).unlisted === true || !data.slug) continue;
    for (const [target, src] of collectLinkImages(tree, data.slug)) {
      if (!Object.prototype.hasOwnProperty.call(index, target)) index[target] = src;
    }
  }
  return index;
}

/** Collects the http(s) links in a page, one per URL, labelled with the first link's text. */
export function collectExternalLinks(tree: Root): ExternalLink[] {
  const links = new Map<string, string>();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;

    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;

    // A link that is only an image is labelled with the image's alt text, if it has any.
    const text = textContent(el).replace(/\s+/g, " ").trim() || imageAlt(el);
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}

/** Gathers the external links of every listed page. */
export function buildExternalLinksIndex(content: ProcessedContent[]): ExternalLinksIndex {
  const index: ExternalLinksIndex = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if ((data as { unlisted?: unknown }).unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[data.slug] = links;
    }
  }
  return index;
}

/**
 * Writes `static/graphExternalLinks.json` so the graph can draw a node for each external link,
 * `static/graphLinkImages.json` so it can draw a linked image as the node the link points to, and
 * `static/graphConfig.json`, the graph settings, for graphs drawn through the scripting API.
 * Quartz's link crawler only records internal links and not what is inside them, so the graph
 * collects these itself.
 */
export const GraphExternalLinks: QuartzEmitterPlugin<Partial<GraphOptions>> = (opts) => {
  const graphs = [opts?.localGraph, opts?.globalGraph];
  const externalEnabled = graphs.some((g) => g?.showExternalLinks !== false);
  const imagesEnabled = graphs.some((g) => g?.showLinkImages !== false);

  async function write(ctx: BuildCtx, slug: string, data: unknown): Promise<FilePath> {
    const fp = joinSegments(ctx.argv.output, slug + ".json") as FilePath;
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(data));
    return fp;
  }

  const emitAll = async (ctx: BuildCtx, content: ProcessedContent[]): Promise<FilePath[]> => {
    const written: FilePath[] = [await write(ctx, graphConfigSlug, resolveGraphOptions(opts))];
    if (externalEnabled) {
      written.push(await write(ctx, externalLinksSlug, buildExternalLinksIndex(content)));
    }
    if (imagesEnabled) {
      written.push(await write(ctx, linkImagesSlug, buildLinkImagesIndex(content)));
    }
    return written;
  };

  return {
    name: "GraphExternalLinks",
    emit: (ctx, content) => emitAll(ctx, content),
    partialEmit: (ctx, content) => emitAll(ctx, content),
  };
};
