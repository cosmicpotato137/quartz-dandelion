import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
import { i18n } from "../i18n";
import style from "./styles/graph.scss";
// @ts-expect-error - inline script imported as string by esbuild loader
import script from "./scripts/graph.inline.ts";
import {
  defaultDisplayOptions,
  defaultForceOptions,
  globalDisplayOptions,
  globalForceOptions,
  type GraphDisplayOptions,
  type GraphForceOptions,
} from "./scripts/obsidian";
import { mergeGraphConfig, type GraphSettingsOverrides } from "./scripts/shared";

export type { GraphDisplayOptions, GraphForceOptions };
export { mergeGraphConfig };

export interface D3Config {
  /**
   * Let a mouse move nodes around, under the "focus" lens. Always off on touch screens: a finger
   * (or pen) never moves a node. Unrelated to scrolling a graph on a touch screen by touch and
   * drag, which always works, on the local and global graph alike.
   */
  drag: boolean;
  /**
   * Zoom the graph in and out with the mouse wheel (or a trackpad pinch) round the pointer, and by
   * pinching with two fingers on a touch screen, between `maxZoomOut` and `maxZoomIn`. The lens
   * still magnifies the graph as zoomed. Defaults to false for the local graph and true for the
   * global graph.
   */
  zoom: boolean;
  /**
   * With `zoom`, how far in the graph can be zoomed, as a percentage of the size it is first
   * drawn at (at least 100). Defaults to 400.
   */
  maxZoomIn?: number;
  /**
   * With `zoom`, how far out the graph can be zoomed, as a percentage of the size it is first
   * drawn at (1 to 100). Defaults to 25.
   */
  maxZoomOut?: number;
  /**
   * Show a button on the graph that highlights `homePage` and brings it back into view, zoomed as
   * the graph first was. Does nothing while the home page isn't in the graph (a local graph far
   * from it). Defaults to false for the local graph and true for the global graph.
   */
  homeButton?: boolean;
  /**
   * The page the home button goes to, as a slug: `"index"` (the default) is the site's home page,
   * `"notes/start"` the page at `notes/start.md`. A leading slash and a `.md` ending are ignored.
   */
  homePage?: string;
  /**
   * Show a button on the graph that highlights the current page and centres the view on it,
   * keeping the zoom as it is. Defaults to false for the local graph and true for the global
   * graph.
   */
  locateButton?: boolean;
  /**
   * Highlight the current page as soon as the graph is drawn, as the home button does: held as if
   * it were hovered until the mouse moves onto it or one of its neighbours (or clicks: off them,
   * that clears the highlight; with `clickToNavigate`, only a click lets go of it), or the screen
   * is touched, and on a touch screen also brought to the centre. Defaults to false for the local
   * graph and true for the global graph.
   */
  focusCurrent?: boolean;
  depth: number;
  /** How spread out the graph is under the lens (1 = default). */
  scale: number;
  fontSize: number;
  removeTags: string[];
  /**
   * Show a node for each tag, linked to the pages tagged with it. Defaults to true. A tag page's
   * graph always shows its tag, linked to the pages the tag page lists (and the tag index's graph
   * every tag), whether this is on, the tag is in `removeTags` or tags are hidden by `tagToggle`.
   */
  showTags: boolean;
  /**
   * Show a button on the graph that hides tag nodes and recomputes the graph without them. The
   * choice is shared by every graph on the site and remembered between visits; tags show until a
   * visitor hides them. Ignored when `showTags` is off.
   */
  tagToggle: boolean;
  /** Show a node for each external (http/https) link. */
  showExternalLinks: boolean;
  /**
   * Draw a node as an image when a page links to it with an image inside the link, as in
   * `[![](cover.png)](Other Page)` or `[![logo](logo.svg)](https://example.com)`. The node shows the
   * image in a ring of its usual colour instead of a label under it. The first link found wins
   * when several give one node an image. External images need CORS headers to be drawn; any image
   * that can't be loaded leaves its node as it was. Defaults to true.
   */
  showLinkImages?: boolean;
  /**
   * Hover effects on the graph. When false, a mouse resting on a node does nothing beyond showing
   * the pointer cursor: no highlight, no pinning or regrouped physics, no extra link pull and no
   * shift against the mouse. Pressing or dragging a node still highlights its neighbourhood while
   * the button is held, as on a touch screen. Defaults to true.
   */
  hover?: boolean;
  focusOnHover?: boolean;
  /**
   * With a mouse (the "focus" lens), highlight a node only when it is clicked, as `tapAction:
   * "select"` does for taps on a touch screen. Resting the mouse on a node highlights nothing. The
   * first click on a node highlights it and its neighbours, and a click on it again opens it; a
   * click on one of its highlighted neighbours highlights that one instead, and a click anywhere
   * else (empty space, or a node that isn't highlighted) only clears the highlight. The highlight
   * stays wherever the mouse goes. Off, resting the mouse on a node highlights it (after
   * `display.hoverDelay`) and a click opens it at once. Ignored with `hover` off, and by graphs
   * drawn through the scripting API (quartz-graph-intro's), whose director reacts to hovers.
   * Defaults to false for the local graph and true for the global graph.
   */
  clickToNavigate?: boolean;
  /**
   * What a tap on a node does on a touch screen (the "scroll" lens). `"open"` opens its page.
   * `"select"` highlights it and brings it into the lens, and a second tap opens it; a tap on
   * empty space brings that spot in and clears the highlight, and nothing else highlights a node
   * (scrolling doesn't highlight what passes under the centre). Defaults to `"open"` for the local
   * graph and `"select"` for the global graph. A mouse click under the "focus" lens is set by
   * `clickToNavigate`.
   */
  tapAction?: "open" | "select";
  /**
   * Width of the graph canvas: a number of pixels or any CSS length ("100%", "40rem", "90vw").
   * Defaults to the full width of the sidebar, up to 24rem, for the local graph, and
   * `min(80vw, 80vh)` for the global graph.
   */
  width?: number | string;
  /**
   * Height of the graph canvas: a number of pixels or any CSS length. Defaults to the same as the
   * width (a square) for both graphs. A local height set alone keeps the full sidebar width.
   */
  height?: number | string;
  display: GraphDisplayOptions;
  forces: GraphForceOptions;
}

export type PartialD3Config = GraphSettingsOverrides<D3Config>;

export interface GraphOptions {
  localGraph?: PartialD3Config;
  globalGraph?: PartialD3Config;
}

const localGraphDefaults: D3Config = {
  drag: false,
  zoom: false,
  maxZoomIn: 400,
  maxZoomOut: 25,
  homeButton: false,
  homePage: "index",
  locateButton: false,
  focusCurrent: false,
  depth: 1,
  scale: 1,
  fontSize: 1,
  showTags: true,
  tagToggle: true,
  showExternalLinks: true,
  showLinkImages: true,
  removeTags: [],
  hover: false,
  focusOnHover: false,
  clickToNavigate: false,
  tapAction: "open",
  display: defaultDisplayOptions,
  forces: defaultForceOptions,
};

const defaultOptions: { localGraph: D3Config; globalGraph: D3Config } = {
  localGraph: localGraphDefaults,
  // The whole graph, focusing on a highlighted neighbourhood, and clicks and taps select. It zooms,
  // and it opens on the current page, highlighted, with buttons that go to the home page and back
  // to it.
  globalGraph: {
    ...localGraphDefaults,
    drag: true,
    hover: true,
    depth: -1,
    removeTags: ["#"],
    focusOnHover: true,
    clickToNavigate: true,
    tapAction: "select",
    zoom: true,
    homeButton: true,
    locateButton: true,
    focusCurrent: true,
    display: globalDisplayOptions,
    forces: globalForceOptions,
  },
};

/** A CSS length for a size option: numbers are pixels; empty or invalid values give undefined. */
export function cssLength(value: unknown): string | undefined {
  if (typeof value === "number")
    return Number.isFinite(value) && value > 0 ? value + "px" : undefined;
  if (typeof value === "string") {
    const trimmed = value.trim();
    // A bare number in a string is taken as pixels too; anything that could break out of the
    // declaration is dropped.
    if (/^\d+(\.\d+)?$/.test(trimmed)) return trimmed + "px";
    if (trimmed && !/[;{}<>"]/.test(trimmed)) return trimmed;
  }
  return undefined;
}

/** Inline style for a graph box from the `width` and `height` options, or undefined for neither. */
export function sizeStyle(config: Pick<D3Config, "width" | "height">): string | undefined {
  const declarations: string[] = [];
  const width = cssLength(config.width);
  const height = cssLength(config.height);
  if (width) declarations.push("width: " + width);
  if (height) declarations.push("height: " + height);
  return declarations.length > 0 ? declarations.join("; ") : undefined;
}

/** The local and global graph settings the plugin's options make, over the defaults. */
export function resolveGraphOptions(userOpts?: Partial<GraphOptions>): {
  localGraph: D3Config;
  globalGraph: D3Config;
} {
  return {
    localGraph: mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph),
    globalGraph: mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph),
  };
}

/** The tooltip and accessible name of the button that opens the global graph. */
const globalGraphLabel = "Open global graph";

export default ((userOpts?: Partial<GraphOptions>) => {
  const Graph: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
    const { localGraph, globalGraph } = resolveGraphOptions(userOpts);

    return (
      <div class={classNames(displayClass, "graph")}>
        <h3>{i18n(cfg.locale ?? "en-US").components.graph.title}</h3>
        <div class="graph-outer" style={sizeStyle(localGraph)}>
          <div class="graph-container" data-cfg={JSON.stringify(localGraph)}></div>
          <button
            type="button"
            class="global-graph-icon"
            aria-label={globalGraphLabel}
            data-tooltip={globalGraphLabel}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
        <div class="global-graph-outer">
          <div
            class="global-graph-container"
            style={sizeStyle(globalGraph)}
            data-cfg={JSON.stringify(globalGraph)}
          ></div>
        </div>
      </div>
    );
  };

  Graph.css = style;
  Graph.afterDOMLoaded = script;

  return Graph;
}) satisfies QuartzComponentConstructor;
