import { QuartzComponent } from '@quartz-community/types';

/**
 * How the graph is drawn: `"cells"` and `"goo"` draw nodes and links as one smooth membrane (a
 * signed distance field), so links melt into the nodes they join; `"cells"` also gives each node a
 * light cell and divides the membrane between neighbouring cells with straight walls. `"none"`
 * draws links as plain lines.
 */
type GraphStyle = "cells" | "goo" | "none";
/**
 * Where the lens is: `"follow"` follows the mouse, `"fixed"` stays at the centre of the canvas while
 * the graph is dragged under it, and `"auto"` picks `"fixed"` on touch screens and `"follow"`
 * otherwise.
 */
type LensModeOption = "auto" | "fixed" | "follow";
interface GraphDisplayOptions {
    /** Draw arrowheads showing which way each link points (default: false). */
    arrows: boolean;
    /**
     * How much a node has to be enlarged on screen (by the lens, and by fitting the graph to the
     * canvas) before its label shows, as a power of two: the label is fully shown from 2^threshold
     * times the node's size and fades out over the halving below it. A lower threshold shows labels
     * on smaller nodes (range: -3 to 3; default: 1).
     */
    textFadeThreshold: number;
    /**
     * Widest a line of label text may be, as a multiple of the font size (an em holds about two
     * characters). A longer title wraps onto more lines of about the same length, centred under its
     * node (0 = never wrap; range: 0 to 40; default: 10).
     */
    labelWidth: number;
    /**
     * Opacity of a box in the background colour drawn behind each label, so a label stays readable
     * where it crosses nodes, links or other labels (0 = no box; range: 0 to 1; default: 0.6).
     */
    labelBackground: number;
    /** Node size multiplier (range: 0.1 to 5; default: 1). */
    nodeSize: number;
    /** Link thickness multiplier (range: 0.1 to 10; default: local 3, global 5). */
    linkThickness: number;
    /**
     * How much bigger a node drawn as an image (see `showLinkImages`) is than a plain node with the
     * same links (range: 0.5 to 5; default: 1).
     */
    imageSize: number;
    /**
     * How the graph is drawn (see `GraphStyle`): `"cells"`, `"goo"` or `"none"` (default: `"cells"`).
     * The membrane needs WebGL2 half-float targets; browsers without them get plain lines.
     */
    graphStyle: GraphStyle;
    /**
     * `"cells"` only: pixels each cell reaches past its node. Bigger cells meet more neighbours
     * (range: 0 to 60; default: 10).
     */
    cellSize: number;
    /**
     * `"cells"` and `"goo"`: how far apart shapes start melting together, as a multiple of the
     * default distance (range: 0.2 to 4; default: 1).
     */
    organicBlend: number;
    /**
     * `"cells"` and `"goo"`: opacity of the soft halo around the membrane. The highlight has none
     * (0 = no halo; range: 0 to 1; default: 0.25).
     */
    organicGlow: number;
    /**
     * Whether the lens follows the mouse (`"follow"`) or stays at the centre of the canvas
     * (`"fixed"`), where touch and drag scrolls the graph under it and a tap on a node selects it and
     * brings it into the lens. `"auto"` picks `"fixed"` on touch screens and `"follow"` otherwise
     * (default: `"auto"`).
     */
    lensMode: LensModeOption;
    /**
     * How much bigger nodes are at the lens centre than in the plain layout (1 = no lens; range: 1 to
     * 16; default: local 3, global 4).
     */
    lensMagnification: number;
    /**
     * `"follow"` only: how far outside the graph, in pixels, the mouse starts to draw nodes towards
     * itself. The pull grows in a straight line from nothing at this distance to `lensPull` at the
     * graph's edge; once the mouse is inside, the lens magnifies instead (0 = off; range: 0 to 1000;
     * default: 500).
     */
    lensReach: number;
    /**
     * `"follow"` only: how strongly nodes are drawn towards a mouse approaching from outside. Nodes
     * nearest the mouse grow as space contracts (0 = nodes stay still until the mouse enters; range:
     * 0 to 0.9; default: local 0.4, global 0.85).
     */
    lensPull: number;
    /**
     * Gap in pixels between the canvas edge and the box nodes are kept in, so nodes and their labels
     * near the rim aren't cut off. Never more than a third of the canvas's shorter side (range: 0 to
     * 100; default: 25).
     */
    lensInset: number;
    /**
     * Nodes the lens shrinks below this fraction of their plain size fade out, and are gone at two
     * thirds of it (0 = never hide nodes; range: 0 to 1; default: local 0.9, global 0.95).
     */
    lensHideScale: number;
    /**
     * How gently the lens follows the mouse (`"follow"`), and a selecting tap eases its node to the
     * centre (`"fixed"`): the percentage of the way still to go that the lens keeps each frame at 60
     * fps (0 = instantly; range: 0 to 95; default: local 70, global 65).
     */
    lensSmoothing: number;
    /**
     * `"follow"` only: milliseconds to blend between the pull outside the graph and the lens inside
     * it when the mouse crosses the edge. Labels fade in and out at the same pace (0 = at once;
     * range: 0 to 2000; default: 500).
     */
    lensTransition: number;
    /**
     * `"fixed"` only: how far the graph moves for each pixel a finger drags it (and how far a fling
     * carries it), as a multiple of the finger's own movement at the lens centre. 1 keeps the graph
     * under the finger there; higher scrolls faster (range: 0.1 to 10; default: 2).
     */
    scrollSpeed: number;
    /**
     * The least room the graph gives each node on screen, in pixels: the side of the square each
     * node would have if the graph's area were shared out evenly. The physics spaces nodes alike in
     * a graph of any size, so fitting a big graph into the canvas would pack them ever tighter;
     * instead, a graph that would be drawn tighter than this is drawn bigger than the canvas, and
     * the view shows part of it. Move it with the mouse at an edge (`lensEdgePan`, `"follow"`) or by
     * dragging (`"fixed"`). Only the nodes round the view are simulated; the rest hold still until
     * the view comes near them (0 = always fit the whole graph; range: 0 to 200; default: local 40,
     * global 60).
     */
    nodeSpacing: number;
    /**
     * `"follow"` only, on a graph bigger than the canvas (see `nodeSpacing`) or while a highlighted
     * node's neighbours lie out of sight: how close to an edge, in pixels, the mouse has to come for
     * the view to start moving that way, faster the nearer the edge. Never more than a third of the
     * canvas's shorter side (0 = off; range: 0 to 200; default: 60).
     */
    lensEdgePan: number;
    /**
     * Milliseconds the highlight of a clicked (or tapped) node takes to fade in or out: its
     * neighbourhood's colours and labels, and the dimming of everything else. Clicking straight from
     * one node to a neighbour crossfades the two neighbourhoods (0 = at once; range: 0 to 2000;
     * default: local 250, global 1000).
     */
    hoverFade: number;
}
interface GraphForceOptions {
    /**
     * Pulls every node towards the centre, as Obsidian's slider does (range: 0 to 1; default: 0.52).
     */
    centreForce: number;
    /**
     * Pushes all nodes and tags away from one another, as Obsidian's slider does (range: 0 to 20;
     * default: local 10, global 12).
     */
    repelForce: number;
    /**
     * Pulls linked nodes towards each other, as Obsidian's slider does (range: 0 to 1; default: local
     * 0.5, global 0.65).
     */
    linkForce: number;
    /**
     * Length links settle at when nothing else is pulling on them (range: 30 to 500; default: local
     * 30, global 250).
     */
    linkDistance: number;
    /**
     * Milliseconds the physics takes to ease to a stop once `stopAfter` or `stopEnergy` brings it to
     * one (0 = at once; range: 0 to 10000; default: 1000).
     */
    simulationStopTime: number;
    /**
     * Seconds the physics runs for before it is brought to a stop (easing out over
     * `simulationStopTime`, so stopped by then), counted from whatever last set it going: the graph
     * loading, a highlight beginning or ending, a drag moving a node, nodes being revealed. The
     * highlighted neighbourhood and the rest of the graph each stop by then at the latest (0 = never;
     * range: 0 to 60; default: 5).
     */
    stopAfter: number;
    /**
     * Percent of its peak energy at which the physics is brought to a stop (easing out over
     * `simulationStopTime`): once the nodes' kinetic energy (the sum of their squared speeds) has
     * fallen below this share of the most it has had since whatever last set the physics going
     * (see `stopAfter`). The highlighted neighbourhood and the rest of the graph are measured and
     * stopped separately. Energy goes as speed squared, so 0.01 is a hundredth of the peak speed;
     * the first layout starts with a burst, so values much above 0.001 stop it before it has
     * unfolded (0 = never; 100 = at once; range: 0 to 100; default: 0.001).
     */
    stopEnergy: number;
}

/** Graph settings: the plain options, plus the `display` and `forces` groups. */
interface GraphSettings {
    display: GraphDisplayOptions;
    forces: GraphForceOptions;
}
/** Graph settings to lay over `C`: any of its options, and any keys of each group. */
type GraphSettingsOverrides<C extends GraphSettings> = Partial<Omit<C, "display" | "forces">> & {
    display?: Partial<GraphDisplayOptions>;
    forces?: Partial<GraphForceOptions>;
};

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
interface D3Config {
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
type PartialD3Config = GraphSettingsOverrides<D3Config>;
interface GraphOptions {
    /** The graph in the sidebar, of the pages round the current one. */
    localGraph?: PartialD3Config;
    /** The graph of every page, opened from the local graph's button or with Ctrl/Cmd + G. */
    globalGraph?: PartialD3Config;
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type D3Config, _default as Graph, type GraphDisplayOptions, type GraphForceOptions, type GraphOptions, type PartialD3Config };
