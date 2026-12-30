import { QuartzComponent } from '@quartz-community/types';

interface GraphDisplayOptions {
    /** Draw arrowheads showing which way each link points. */
    arrows: boolean;
    /** Lens scale (as log2) at which labels are fully visible; they fade out over the octave below. Obsidian's slider runs from -3 to 3. */
    textFadeThreshold: number;
    /**
     * Widest a line of label text may be, as a multiple of the font size (an em holds about two
     * characters). A longer title wraps onto more lines of about the same length, centred under its
     * node. 0 keeps every label on one line.
     */
    labelWidth: number;
    /**
     * Opacity, 0 to 1, of a box in the background colour drawn behind each label, so a label stays
     * readable where it crosses nodes, links or other labels. 0 draws none.
     */
    labelBackground: number;
    /** Node size multiplier. Obsidian's slider runs from 0.1 to 5. */
    nodeSize: number;
    /** Link thickness multiplier. Obsidian's slider runs from 0.1 to 5. */
    linkThickness: number;
    /**
     * How much bigger a node drawn as an image (see `showLinkImages`) is than a plain node with the
     * same links, 0.5 to 5, so the image can be made out.
     */
    imageSize: number;
    /**
     * Draw nodes and links as one smooth signed-distance-field membrane, so links melt into the nodes
     * they join. Needs WebGL2; browsers without it get plain lines.
     */
    organic: boolean;
    /**
     * How the membrane is drawn. Either way, nodes and links melt together like goo. `"cells"` also
     * gives each node a light blob, its cell, and divides the membrane between neighbouring cells
     * with straight walls, so packed nodes form polygons, like bubbles in goo. `"goo"` is smooth.
     */
    organicStyle: "cells" | "goo";
    /** Cells: pixels each cell reaches past its node, 0 to 60. Bigger cells meet more neighbours. */
    cellSize: number;
    /** How far apart shapes start melting together, as a multiple of the default. 0.2 to 4. */
    organicBlend: number;
    /** Opacity of the soft halo around the membrane, 0 to 1. The highlight has none. */
    organicGlow: number;
    /**
     * How the graph is fitted into the canvas. `"focus"` magnifies the area under the mouse;
     * `"scroll"` is the focus lens with the mouse held at the centre: touch and drag the graph to
     * move nodes into and out of the lens, and tap a node to select it and bring it into the lens
     * (a second tap opens it). `"auto"` uses `"scroll"` on touch screens and `"focus"` otherwise.
     */
    lens: "auto" | "focus" | "scroll";
    /** How much bigger nodes are at the lens centre than in the plain layout. 1 to 16. */
    lensMagnification: number;
    /**
     * Focus lens: how far outside the graph, in pixels, the mouse starts to draw nodes towards
     * itself. The pull grows in a straight line from nothing at this distance to `lensPull` at the
     * graph's edge; once the mouse is inside, the lens magnifies instead. 0 turns the pull off.
     */
    lensReach: number;
    /**
     * Focus lens: how strongly nodes are drawn towards a mouse approaching from outside, 0 to 0.9.
     * Nodes nearest the mouse grow as space contracts. 0 leaves them still until the mouse enters.
     */
    lensPull: number;
    /**
     * How much a link near the lens shortens its rest length, as a fraction of its normal length,
     * 0 to 0.9. Highlighting a node pins it and amplifies this pull on its links, while unrelated
     * nodes are repelled. The force simulation balances everything against the other forces.
     */
    lensLinkPull: number;
    /**
     * How close, in pixels from a node's edge, the lens centre must come for the node to start
     * pulling its links in. The pull eases up from nothing at this distance to full on the node.
     */
    lensLinkPullRadius: number;
    /**
     * Gap in pixels between the canvas edge and the box nodes are confined to, so nodes and their
     * labels near the rim aren't cut off.
     */
    lensInset: number;
    /**
     * Nodes the lens shrinks below this fraction of their plain size fade out, and are gone at two
     * thirds of it. 0 to 1; 0 never hides nodes.
     */
    lensHideScale: number;
    /**
     * No label is drawn more than this many pixels from the lens centre: labels fade out as their
     * node nears it, and text crossing it is cut off. 0 shows every label.
     */
    lensLabelRadius: number;
    /** How gently the focus lens follows the mouse, and a selecting tap on the scroll lens eases a node to the centre: 0 snaps, 0.95 drifts. */
    lensSmoothing: number;
    /**
     * Focus lens: milliseconds to blend between the pull outside the graph and the lens inside it
     * when the mouse crosses the edge. 0 switches at once.
     */
    lensTransition: number;
    /**
     * Scroll lens: the least gap, in pixels on screen, between the neighbours of the highlighted
     * node, spread round it in their own order on rings as close to it as the gap allows. As many
     * as fit go on rings a gap apart within the part of the lens that draws them in full; any left
     * over go on rings further out, out of sight until scrolled to, the gap apart wherever they are
     * brought into the lens centre. 0 (the default) leaves them to the physics, which then treats a
     * highlighted node and its neighbours exactly as it does on the focus lens.
     */
    lensSpread: number;
    /**
     * Scroll lens: how far the graph moves for each pixel a finger drags it (and how far a fling
     * carries it), as a multiple of the finger's own movement at the lens centre. 1 keeps the
     * graph under the finger there; higher scrolls faster. 0.1 to 10.
     */
    scrollSpeed: number;
    /**
     * The least room the graph gives each node on screen, in pixels: the side of the square each
     * node would have if the graph's area were shared out evenly. The physics spaces nodes alike in
     * a graph of any size, so fitting a big graph into the canvas would pack them ever tighter;
     * instead, a graph that would be drawn tighter than this is drawn bigger than the canvas, and
     * the view shows part of it. Move it with the mouse at an edge (`lensEdgePan`, "focus") or by
     * dragging ("scroll"). Only the nodes round the view are simulated; the rest hold still until
     * the view comes near them. 0 always fits the whole graph in the canvas.
     */
    nodeSpacing: number;
    /**
     * Focus lens, on a graph bigger than the canvas (see `nodeSpacing`): how close to an edge, in
     * pixels, the mouse has to come for the view to start moving that way, faster the nearer the
     * edge. 0 never moves the view.
     */
    lensEdgePan: number;
    /**
     * Milliseconds the highlight of a clicked (or tapped) node takes to fade in or out: its
     * neighbourhood's colours and labels, and the dimming of everything else. Clicking straight from
     * one node to a neighbour crossfades the two neighbourhoods. 0 switches at once.
     */
    hoverFade: number;
}
interface GraphForceOptions {
    /** Pulls every node towards the centre. Obsidian's slider runs from 0 to 1. */
    centreForce: number;
    /** Pushes all nodes and tags away from one another. Obsidian's slider runs from 0 to 20. */
    repelForce: number;
    /** Pulls linked nodes towards each other. Obsidian's slider runs from 0 to 1. */
    linkForce: number;
    /** Length links settle at when nothing else is pulling on them. Obsidian's slider runs from 30 to 500. */
    linkDistance: number;
    /**
     * While a node is highlighted, milliseconds the rest of the graph keeps moving before it eases
     * to a stop over `hoverSettleFade`. While one is dragged, the whole graph follows
     * `hoverFocusHold`.
     */
    hoverRestHold: number;
    /**
     * While a node is highlighted or dragged, milliseconds its neighbourhood keeps moving before it
     * eases to a stop over `hoverSettleFade`. A drag restarts the clock each time the node moves.
     */
    hoverFocusHold: number;
    /**
     * Milliseconds over which the settling of a highlight, and `stopAfter` and `stopEnergy`, ease
     * the motion down to nothing. 0 stops at once.
     */
    hoverSettleFade: number;
    /**
     * Seconds the physics runs for before it is brought to a stop (over `hoverSettleFade`, ending
     * at this time), counted from whatever last set it going: the graph loading, a highlight
     * beginning or ending, a drag moving a node, nodes being revealed, the lens pulling links in.
     * The highlighted neighbourhood and the rest of the graph each stop by then at the latest. 0
     * never stops it this way.
     */
    stopAfter: number;
    /**
     * Percent of its peak energy at which the physics is brought to a stop (over
     * `hoverSettleFade`): once the nodes' kinetic energy (the sum of their squared speeds) has
     * fallen below this share of the most it has had since whatever last set the physics going
     * (see `stopAfter`). The highlighted neighbourhood and the rest of the graph are measured and
     * stopped separately. Energy goes as speed squared, so 0.01 is a hundredth of the peak speed;
     * the first layout starts with a burst, so values much above 0.001 stop it before it has
     * unfolded. 0 never stops it this way.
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
 * Every graph navigates by clicks and taps. A click (or tap) on a node highlights it and its
 * neighbours, and a click on it again opens it; a click on one of its highlighted neighbours
 * highlights that one instead, and a click anywhere else only clears the highlight. Clicking a
 * node's label does the same as clicking the node. Pointing at a node highlights nothing. On a
 * touch screen (the "scroll" lens) a tapped node is also brought into the lens, and with nothing
 * highlighted, a tap on empty space brings that spot in.
 */
interface D3Config {
    /**
     * Let a mouse move nodes around, under the "focus" lens; dragging a node highlights it. Always
     * off on touch screens: a finger (or pen) never moves a node. Unrelated to scrolling a graph on a
     * touch screen by touch and drag, which always works, on the local and global graph alike.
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
     * Highlight the current page as soon as the graph is drawn, as the home button does, as if it
     * had been clicked, and on a touch screen also bring it to the centre. Defaults to false for the
     * local graph and true for the global graph.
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
     * While a node is highlighted, dim everything that isn't linked to it. Defaults to false for the
     * local graph and true for the global graph.
     */
    focusOnHover?: boolean;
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
type PartialD3Config = GraphSettingsOverrides<D3Config>;
interface GraphOptions {
    localGraph?: PartialD3Config;
    globalGraph?: PartialD3Config;
}
declare const _default: (userOpts?: Partial<GraphOptions>) => QuartzComponent;

export { type D3Config, _default as Graph, type GraphDisplayOptions, type GraphForceOptions, type GraphOptions, type PartialD3Config };
