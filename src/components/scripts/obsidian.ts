// Mirrors how Obsidian's graph view turns its "Display" and "Forces" settings into simulation
// and render values, so settings copied from `.obsidian/graph.json` behave the same here.

import { clamp } from "./math";

export interface GraphDisplayOptions {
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
  /** Opacity of the soft halo around the membrane, 0 to 1. The hover highlight has none. */
  organicGlow: number;
  /**
   * How the graph is fitted into the canvas. `"focus"` magnifies the area under the mouse;
   * `"scroll"` is the focus lens with the mouse held at the centre: touch and drag the graph to
   * move nodes into and out of the lens, and tap a node to open it (or select it first; see
   * `tapAction`).
   * `"auto"` uses `"scroll"` on touch screens and `"focus"` otherwise.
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
   * 0 to 0.9. Hovering pins the node and amplifies this pull on its links, while unrelated nodes
   * are repelled. The force simulation balances everything against the other forces.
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
   * highlighted node and its neighbours exactly as it does a hovered one on the focus lens.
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
   * Pixels the pointer may stray from one of a hovered node's highlighted links and keep the
   * hover, so it can travel down the link to the neighbour at the other end. 0 keeps the hover
   * only while the pointer is on the node.
   */
  hoverLinkSlack: number;
  /**
   * While hovering, how far the highlighted nodes move against the mouse, as a multiple of how far
   * it moves across the graph, 0 to 4. 1 moves them the same distance the other way; 0 leaves them.
   * A mouse moving towards the middle of the canvas moves them less than one moving away: about
   * the same near the middle, less and less towards the edges, and not at all at an edge.
   */
  hoverShift: number;
  /**
   * How strongly `hoverShift` keeps the highlighted nodes off the canvas edges, 0 to 8. 1 is the
   * curve described there; 0 treats moves towards and away from the middle alike. Above 1, moves
   * towards the middle stop shifting them sooner (at 1/sqrt(bias) of the way to the edge), and
   * moves away from it shift them up to `bias` times as far at the edge, pulling them back in.
   */
  hoverEdgeBias: number;
  /**
   * Milliseconds the hover highlight takes to fade in or out: the hovered neighbourhood's colours
   * and labels, and the dimming of everything else. Moving straight from one node to another
   * crossfades the two neighbourhoods. 0 switches at once.
   */
  hoverFade: number;
  /**
   * Mouse only: milliseconds the pointer has to stay on a node that isn't highlighted before it
   * is, so a mouse passing over nodes on its way elsewhere doesn't highlight each one. While it
   * waits on a node, whatever was highlighted stays highlighted. Moving onto a highlighted node
   * (the hovered node's neighbours) hovers it at once, and leaving every node clears the
   * highlight at once, as do presses, taps and the touch lens. 0 highlights at once.
   */
  hoverDelay: number;
}

export interface GraphForceOptions {
  /** Pulls every node towards the centre. Obsidian's slider runs from 0 to 1. */
  centreForce: number;
  /** Pushes all nodes and tags away from one another. Obsidian's slider runs from 0 to 20. */
  repelForce: number;
  /** Pulls linked nodes towards each other. Obsidian's slider runs from 0 to 1. */
  linkForce: number;
  /** Length links settle at when nothing else is pulling on them. Obsidian's slider runs from 30 to 500. */
  linkDistance: number;
  /**
   * While a node is hovered, milliseconds the rest of the graph keeps moving before it eases to a
   * stop over `hoverSettleFade`. While one is dragged, the whole graph follows `hoverFocusHold`.
   */
  hoverRestHold: number;
  /**
   * While a node is hovered or dragged, milliseconds its neighbourhood keeps moving before it eases
   * to a stop over `hoverSettleFade`. A drag restarts the clock each time the node moves.
   */
  hoverFocusHold: number;
  /**
   * Milliseconds over which hover settling, and `stopAfter` and `stopEnergy`, ease the motion down
   * to nothing. 0 stops at once.
   */
  hoverSettleFade: number;
  /**
   * Seconds the physics runs for before it is brought to a stop (over `hoverSettleFade`, ending
   * at this time), counted from whatever last set it going: the graph loading, a hover beginning
   * or ending, a drag moving a node, nodes being revealed, the lens pulling links in. The hovered
   * neighbourhood and the rest of the graph each stop by then at the latest. 0 never stops it
   * this way.
   */
  stopAfter: number;
  /**
   * Percent of its peak energy at which the physics is brought to a stop (over
   * `hoverSettleFade`): once the nodes' kinetic energy (the sum of their squared speeds) has
   * fallen below this share of the most it has had since whatever last set the physics going
   * (see `stopAfter`). The hovered neighbourhood and the rest of the graph are measured and
   * stopped separately. Energy goes as speed squared, so 0.01 is a hundredth of the peak speed;
   * the first layout starts with a burst, so values much above 0.001 stop it before it has
   * unfolded. 0 never stops it this way.
   */
  stopEnergy: number;
}

export const defaultDisplayOptions: GraphDisplayOptions = {
  arrows: false,
  textFadeThreshold: -1,
  labelWidth: 10,
  nodeSize: 1,
  linkThickness: 3,
  imageSize: 2,
  organic: true,
  organicStyle: "cells",
  cellSize: 10,
  organicBlend: 1,
  organicGlow: 0.25,
  lens: "auto",
  lensMagnification: 3,
  lensReach: 1000,
  lensPull: 0.4,
  lensLinkPull: 0.2,
  lensLinkPullRadius: 300,
  lensInset: 24,
  lensHideScale: 0.9,
  lensLabelRadius: 120,
  lensSmoothing: 0.7,
  lensTransition: 400,
  lensSpread: 0,
  scrollSpeed: 2,
  nodeSpacing: 40,
  lensEdgePan: 60,
  hoverLinkSlack: 50,
  hoverShift: 1,
  hoverEdgeBias: 1,
  hoverFade: 250,
  hoverDelay: 200,
};

export const defaultForceOptions: GraphForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 0.5,
  linkDistance: 30,
  hoverRestHold: 1000,
  hoverFocusHold: 500,
  hoverSettleFade: 1000,
  stopAfter: 10,
  stopEnergy: 0.001,
};

/** The global graph's display defaults: the local graph's, with these changes. */
export const globalDisplayOptions: GraphDisplayOptions = {
  ...defaultDisplayOptions,
  nodeSize: 2,
  linkThickness: 5,
  lensMagnification: 4,
  lensPull: 0.9,
  nodeSpacing: 60,
  lensHideScale: 0.95,
  lensLabelRadius: 300,
  lensSmoothing: 0.8,
  hoverLinkSlack: 80,
  hoverShift: 1.5,
  hoverEdgeBias: 5,
  hoverFade: 1000,
};

/** The global graph's force defaults: the local graph's, with these changes. */
export const globalForceOptions: GraphForceOptions = {
  ...defaultForceOptions,
  repelForce: 20,
  linkForce: 0.4,
  linkDistance: 150,
};

/**
 * Obsidian's centre and link force sliders are exponential: a position of 0..1 maps to a
 * strength of 0..1, with the default centre position of 0.52 giving roughly 0.1.
 */
export function sliderToStrength(position: number): number {
  const base = 0.01;
  return (Math.pow(base, 1 - clamp(position, 0, 1)) - base) / (1 - base);
}

/** Repel is cubed, so the default of 10 is a many-body strength of -1000. */
export function repelStrength(repelForce: number): number {
  return -Math.max(1, Math.pow(Math.max(0, repelForce), 3));
}

/**
 * World-space radius of a node with `weight` links. Unlike Obsidian, which keeps every node with
 * fewer than seven links the same size, this grows from the very first link, then levels off.
 */
export function nodeRadius(weight: number, nodeSize: number): number {
  return nodeSize * Math.min(6 + 3 * Math.sqrt(Math.max(0, weight)), 40);
}

/** Label opacity at a given scale: fully visible at 2^threshold, gone an octave below. */
export function textAlpha(scale: number, textFadeThreshold: number): number {
  return clamp(Math.log2(scale) + 1 - textFadeThreshold, 0, 1);
}
