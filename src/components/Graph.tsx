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

/**
 * Every graph navigates by clicks and taps. With `focusNodes`, a click (or tap) on a node
 * highlights it and its neighbours and dims the rest, and a click on it again opens it; a click on
 * one of its highlighted neighbours highlights that one instead, and a click anywhere else only
 * clears the highlight. Without, a click on a node opens it straight away. Clicking a node's label
 * does the same as clicking the node. Pointing at a node highlights nothing. On a touch screen (the
 * `"fixed"` lens) a tapped node is also brought into the lens, and with nothing highlighted, a tap
 * on empty space brings that spot in.
 *
 * Each option's comment ends with its range, where it has one (the values the graph accepts;
 * others are clamped to it), and its default. A default given as "local X, global Y" differs
 * between the local and the global graph.
 */
export interface D3Config {
  /**
   * Let a mouse move nodes around by clicking and dragging them, under the `"follow"` lens. Always
   * off on touch screens: a finger (or pen) never moves a node. Unrelated to scrolling a graph on a
   * touch screen by touch and drag, which always works (default: local false, global true).
   */
  drag: boolean;
  /**
   * Zoom the graph in and out with the mouse wheel (or a trackpad pinch) round the pointer, and by
   * pinching with two fingers on a touch screen, between `maxZoomOut` and `maxZoomIn`. The lens
   * still magnifies the graph as zoomed (default: local false, global true).
   */
  zoom: boolean;
  /**
   * With `zoom`, how far in the graph can be zoomed, as a percentage of the size it is first drawn
   * at (range: 100 to 1600; default: 400).
   */
  maxZoomIn?: number;
  /**
   * With `zoom`, how far out the graph can be zoomed, as a percentage of the size it is first drawn
   * at (range: 1 to 100; default: 25).
   */
  maxZoomOut?: number;
  /**
   * Show a button on the graph that highlights `homePage` and brings it back into view, zoomed as
   * the graph first was. Does nothing while the home page isn't in the graph (a local graph far
   * from it) (default: local false, global true).
   */
  homeButton?: boolean;
  /**
   * The page the home button goes to, as a slug: `"index"` is the site's home page, `"notes/start"`
   * the page at `notes/start.md`. A leading slash and a `.md` ending are ignored (default:
   * `"index"`).
   */
  homePage?: string;
  /**
   * Show a button on the graph that highlights the current page and centres the view on it,
   * keeping the zoom as it is (default: local false, global true).
   */
  locateButton?: boolean;
  /**
   * Show back and forward buttons on the graph that highlight the nodes highlighted before, in the
   * order they were highlighted, as a browser's do its pages, and bring each into view. With
   * nothing highlighted, back highlights the last node again. Each graph keeps its own trail while
   * the site is open in the tab, so it goes on from it on another page or when reopened, stepping
   * past nodes that aren't in the graph there (default: local false, global true).
   */
  historyButtons?: boolean;
  /**
   * Highlight the current page as soon as the graph opens, as the home button does, and on a touch
   * screen also bring it to the centre (default: local false, global true).
   */
  focusCurrentOnOpen?: boolean;
  /**
   * How many links away from the current page to show (-1 = every page; range: -1 or more;
   * default: local 1, global -1).
   */
  depth: number;
  /**
   * How spread out the graph is under the lens: above 1 spreads it out, below 1 packs it in (range:
   * 0.1 to 3; default: 1).
   */
  scale: number;
  /** Label size, as a multiple of 15px (range: 0.2 to 2; default: 1). */
  fontSize: number;
  /**
   * Show a node for each tag, linked to the pages tagged with it. A tag page's graph always shows
   * its tag, linked to the pages the tag page lists (and the tag index's graph every tag), whether
   * this is on or tags are hidden by `tagToggle` (default: true).
   */
  showTags: boolean;
  /**
   * Show a button on the graph that hides tag nodes and recomputes the graph without them. The
   * choice is shared by every graph on the site and remembered between visits; tags show until a
   * visitor hides them. Ignored when `showTags` is off. On a tag page, its tag is always shown
   * (default: true).
   */
  tagToggle: boolean;
  /**
   * Show a node, drawn as a diamond, for each external (http/https) link (default: true).
   */
  showExternalLinks: boolean;
  /**
   * Draw a node as an image when a page links to it with an image inside the link, as in
   * `[![](cover.png)](Other Page)` or `[![logo](logo.svg)](https://example.com)`. The node shows the
   * image in a ring of its usual colour instead of a label under it. The first link found wins
   * when several give one node an image. External images need CORS headers to be drawn; any image
   * that can't be loaded leaves its node as it was (default: true).
   */
  showLinkImages?: boolean;
  /**
   * Whether nodes can be focused. On, a click (or tap) on a node highlights it and its neighbours
   * and dims everything not linked to it, and a second click opens it. Off, a click opens it
   * straight away. Graphs drawn through the scripting API always focus (default: local false,
   * global true).
   */
  focusNodes?: boolean;
  /**
   * Width of the graph canvas: a number of pixels or any CSS length ("400px", "100%", "40rem",
   * "90vw") (default: local the full width of the sidebar, up to 24rem; global `min(80vw, 80vh)`,
   * `min(90vw, 80vh)` on narrow screens).
   */
  width?: number | string;
  /**
   * Height of the graph canvas: a number of pixels or any CSS length ("400px", "100%", "40rem",
   * "90vh"). A local height set alone keeps the full sidebar width (default: the same as the
   * width, a square, for both graphs).
   */
  height?: number | string;
  display: GraphDisplayOptions;
  forces: GraphForceOptions;
}

export type PartialD3Config = GraphSettingsOverrides<D3Config>;

export interface GraphOptions {
  /** The graph in the sidebar, of the pages round the current one. */
  localGraph?: PartialD3Config;
  /** The graph of every page, opened from the local graph's button or with Ctrl/Cmd + G. */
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
  historyButtons: false,
  focusCurrentOnOpen: false,
  depth: 1,
  scale: 1,
  fontSize: 1,
  showTags: true,
  tagToggle: true,
  showExternalLinks: true,
  showLinkImages: true,
  focusNodes: false,
  display: defaultDisplayOptions,
  forces: defaultForceOptions,
};

const defaultOptions: { localGraph: D3Config; globalGraph: D3Config } = {
  localGraph: localGraphDefaults,
  // The whole graph, focusing on a highlighted neighbourhood. It zooms, and it opens on the
  // current page, highlighted, with buttons that go to the home page and back to it, and back and
  // forward through the nodes highlighted.
  globalGraph: {
    ...localGraphDefaults,
    drag: true,
    depth: -1,
    focusNodes: true,
    zoom: true,
    homeButton: true,
    locateButton: true,
    historyButtons: true,
    focusCurrentOnOpen: true,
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
