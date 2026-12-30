# @quartz-community/graph

The Graph View component for Quartz - visualize your digital garden as an interactive network graph.

## Features

- 🕸️ **Interactive Network Graph** - Visualize connections between your pages
- 🎨 **Local & Global Views** - See connections to current page or explore the entire graph
- ⚡ **Smooth Animations** - D3 force simulation, drawn by a single WebGL2 canvas
- 🏷️ **Tag Support** - Visualize tags as nodes in the graph
- 🔗 **External Links** - Show each external link as its own node, labelled with its link text
- 🔍 **Lens** - The graph fits the canvas (a big one overflows it, and the view follows the mouse to an edge); nodes grow under the mouse, or under a lens held at the centre on touch screens
- 🔎 **Zoom** - Wheel, trackpad pinch or two-finger pinch zooms the global graph in and out, within set limits
- 👆 **Click to Navigate** - A click (or tap) on a node or its label highlights it and its neighbours; a second click opens it
- 🏠 **Home Button** - The global graph opens on the current page, highlighted, and a button brings you back to it
- 💾 **Visited Tracking** - Highlights pages you've already visited
- ⌨️ **Keyboard Shortcuts** - Press `Ctrl/Cmd + G` to toggle the global graph

## Installation

```bash
npx quartz plugin add github:quartz-community/graph
```

## Usage

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    layout:
      position: right
      priority: 10
```

The local and global graphs are configured separately. Each has `display` and `forces` groups that mirror the
**Display** and **Forces** sections of Obsidian's graph view settings:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        depth: 1
        display:
          arrows: true
          textFadeThreshold: -1
      globalGraph:
        forces:
          centreForce: 0.6
          repelForce: 12
```

For advanced use cases, you can override in TypeScript:

```ts title="quartz.ts (override)"
import * as ExternalPlugin from "./.quartz/plugins";

ExternalPlugin.Graph({
  localGraph: {
    depth: 1,
    display: { arrows: true },
  },
  globalGraph: {
    depth: -1,
    forces: { repelForce: 15, linkDistance: 300 },
  },
});
```

## Configuration Options

```typescript
interface D3Config {
  /** Let a mouse move nodes under the "focus" lens; always off on touch screens (scrolling by touch and drag always works) */
  drag: boolean;
  /** Zoom with the mouse wheel, a trackpad pinch or two fingers (local false, global true) */
  zoom: boolean;
  /** With zoom: how far in, as a percentage of the size the graph is first drawn at (default 400) */
  maxZoomIn?: number;
  /** With zoom: how far out, as a percentage of the size the graph is first drawn at (1 to 100, default 25) */
  maxZoomOut?: number;
  /** Show a button that highlights `homePage` and brings it into view, zoomed back (local false, global true) */
  homeButton?: boolean;
  /** The page the home button goes to, as a slug (default "index", the site's home page) */
  homePage?: string;
  /** Show a button that highlights the current page and centres the view on it, keeping the zoom (local false, global true) */
  locateButton?: boolean;
  /** Highlight the current page when the graph opens, as the home button does (local false, global true) */
  focusCurrent?: boolean;
  /** Depth of connections to show (-1 for all) */
  depth: number;
  /** How spread out the graph is under the lens (1 = default) */
  scale: number;
  /** Label font size */
  fontSize: number;
  /** Tags to exclude */
  removeTags: string[];
  /** Show tags as nodes (default true). On a tag page its tag is always shown, linked to the pages it lists */
  showTags: boolean;
  /** Show a button that hides every tag (tag nodes, tag pages and links to them) and recomputes the graph (default true; the current tag page stays) */
  tagToggle: boolean;
  /** Show external (http/https) links as nodes */
  showExternalLinks: boolean;
  /** Draw a node as the image inside a link that points to it, with no label (default true) */
  showLinkImages?: boolean;
  /** While a node is highlighted, dim everything not linked to it (local false, global true) */
  focusOnHover?: boolean;
  /** Canvas width: pixels, or any CSS length ("100%", "40rem", "90vw") */
  width?: number | string;
  /** Canvas height: pixels, or any CSS length */
  height?: number | string;
  display: {
    /** Draw arrowheads showing which way each link points */
    arrows: boolean;
    /** Node scale at which labels fade in (-3 to 3); lower shows labels on smaller nodes */
    textFadeThreshold: number;
    /** Widest a line of label text may be, in multiples of the font size; longer titles wrap (default 10, 0 = never) */
    labelWidth: number;
    /** Opacity of the box in the background colour behind each label, so labels stay readable over nodes and links (0 to 1, default 0.6, 0 = none) */
    labelBackground: number;
    /** Node size multiplier (0.1 to 5) */
    nodeSize: number;
    /** Link thickness multiplier (0.1 to 5) */
    linkThickness: number;
    /** How much bigger a node drawn as an image is than a plain node with the same links (0.5 to 5) */
    imageSize: number;
    /** Melt nodes and links into one smooth membrane (WebGL2; falls back to lines) */
    organic: boolean;
    /** "cells": divide the membrane into polygonal cells with straight walls; "goo": smooth */
    organicStyle: "cells" | "goo";
    /** Cells: pixels each cell reaches past its node (0 to 60) */
    cellSize: number;
    /** How far apart shapes start melting together, relative to the default (0.2 to 4) */
    organicBlend: number;
    /** Opacity of the soft halo around the membrane (0 to 1); the highlight has none */
    organicGlow: number;
    /** "focus" magnifies around the mouse, "scroll" drags the graph under the lens held at the centre; "auto" picks by device */
    lens: "auto" | "focus" | "scroll";
    /** How much bigger nodes are at the lens centre (1 to 16) */
    lensMagnification: number;
    /** Pixels outside the graph at which the mouse starts drawing nodes towards itself (0 = off) */
    lensReach: number;
    /** How strongly nodes move towards a mouse approaching from outside (0 to 0.9) */
    lensPull: number;
    /** How much links near the lens shorten, rebalancing against the other forces (0 to 0.9) */
    lensLinkPull: number;
    /** Pixels from a node at which the lens starts making it pull its links in */
    lensLinkPullRadius: number;
    /** Pixels between the canvas edge and the box nodes are kept in */
    lensInset: number;
    /** Nodes shrunk below this fraction of their plain size fade out (0 to 1; 0 = never) */
    lensHideScale: number;
    /** No label is drawn more than this many pixels from the lens centre (0 = everywhere) */
    lensLabelRadius: number;
    /** How gently the lens follows the mouse (0 = instantly, 0.95 = very slowly) */
    lensSmoothing: number;
    /** Milliseconds to blend between the pull outside the graph and the lens inside it */
    lensTransition: number;
    /** Scroll lens: least gap in pixels between the highlighted node's neighbours, spread round it (default 0 = off: physics as on desktop) */
    lensSpread: number;
    /** Scroll lens: how far the graph moves per pixel a finger drags it, at the centre (0.1 to 10, default 2) */
    scrollSpeed: number;
    /** Least room in pixels the graph gives each node; a graph that would be tighter is drawn bigger than the canvas (0 = always fit) */
    nodeSpacing: number;
    /** Focus lens, graph reaching past the canvas: pixels from an edge at which the mouse moves the view that way (0 = off) */
    lensEdgePan: number;
    /** Milliseconds the highlight of a clicked node takes to fade in or out (0 = at once) */
    hoverFade: number;
  };
  forces: {
    /** Pull towards the centre (0 to 1) */
    centreForce: number;
    /** Push all nodes and tags away from one another (0 to 20) */
    repelForce: number;
    /** Pull linked nodes towards each other (0 to 1) */
    linkForce: number;
    /** Length links settle at (30 to 500) */
    linkDistance: number;
    /** While a node is highlighted, milliseconds the rest of the graph moves before easing to a stop */
    hoverRestHold: number;
    /** While a node is highlighted or dragged, milliseconds its neighbourhood (or, dragging, the whole graph) moves before easing to a stop */
    hoverFocusHold: number;
    /** Milliseconds the settling of a highlight, stopAfter and stopEnergy take to ease motion down to nothing */
    hoverSettleFade: number;
    /** Seconds the physics runs after whatever last set it going before it is brought to a stop (0 = never) */
    stopAfter: number;
    /** Percent of its peak energy at which the highlighted group, or the rest, is brought to a stop (0 = never) */
    stopEnergy: number;
  };
}

interface GraphOptions {
  localGraph?: PartialD3Config; // Local page graph config
  globalGraph?: PartialD3Config; // Global graph config
}
```

Any option you leave out keeps its default, including individual keys inside `display` and `forces`.

Long titles wrap. No line of a label is wider than `display.labelWidth` times the font size (10 by default, about 20
characters), so a longer title breaks at spaces onto lines of about the same length, centred under its node. A word too
long for a line by itself breaks after a hyphen, slash, underscore or dot, or else between letters. Set `labelWidth: 0`
to keep every label on one line.

Each label sits on a rounded box in the page's background colour (`--light`), so it stays
readable where it crosses nodes, links or other labels. `display.labelBackground` sets how solid the box is, from 0 (no
box, the old look) to 1 (fully opaque); the default is 0.6.

## Organic Rendering

By default, nodes and links are drawn as one smooth shape: each node is a disc and each link a capsule that flares
where it meets its nodes and pinches to the link thickness in the middle. They are combined in a 2D signed distance
field with an exponential smooth-minimum, so links melt into their nodes like goo. Each link is one solid colour, so a
link stands apart from the nodes it joins.

With the default `organicStyle: cells`, each node's blob is also a light cell, `cellSize` pixels bigger than the node,
and the goo is divided between neighbouring cells by straight walls, like bubbles packed into it. Where nodes are
packed close, the walls divide the goo into polygons, mostly five- and six-sided; where they are spread out, a node
keeps a round blob, and a wall crosses a short link where its two cells meet. Walls fade out a couple of dozen pixels
from their cells, so long links stay smooth. On a light theme the walls take the page's background colour, so they
read as light gaps between the cells; on a dark theme they are a darker film. `organicStyle: goo` draws the smooth goo
without cells.

While a node is highlighted, its links and neighbours are drawn as a separate membrane on top of the rest of the graph, so
nothing in the background melts into the highlight or is drawn over it, and the highlight has no halo, so its edges stay
crisp. Nodes and links that aren't highlighted are faded towards the background colour rather than made see-through.

Every node also grows with its number of links, starting from the first one, up to a cap.

| Option                 | Default   | Description                                                                                               |
| ---------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| `display.organic`      | `true`    | Draw the membrane. `false` draws plain lines.                                                             |
| `display.organicStyle` | `"cells"` | `"cells"`: goo divided into polygonal cells by straight walls. `"goo"`: smooth goo.                       |
| `display.cellSize`     | `10`      | Cells: pixels each cell reaches past its node, 0 to 60. Bigger cells meet more neighbours, so more walls. |
| `display.organicBlend` | `1`       | How far apart shapes start melting together, as a multiple of the default, 0.2 to 4.                      |
| `display.organicGlow`  | `0.25`    | Opacity of the soft halo around the membrane, 0 to 1. The highlight has none.                             |

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    options:
      globalGraph:
        display:
          cellSize: 16 # bigger cells, more walls
          organicGlow: 0 # no halo
      localGraph:
        display:
          organicStyle: goo # smooth, no cells
```

Browsers that can't render to half-float textures fall back to plain lines.

Cells cost two cheap passes per frame on top of the goo: every node draws a small quad twice, with its distance to the
pixel as depth, so the depth test finds each pixel's nearest cell and then its next nearest. The membrane's final pass
draws the wall where those two are equally near.

Smoothing, cell size, glow, link width and arrows are fixed sizes in pixels, so they look the same wherever the lens
makes nodes bigger or smaller. Under the lens, nodes squeezed together near the rim pack into cells. On a dense graph
the membrane can become spongy; lower `organicBlend` to tighten it.

## Lens

The graph is fitted inside the canvas (a big one overflows it; the global graph can also be zoomed, see Zooming
below), and a radial lens decides how big
each node is drawn, in the spirit of M. C. Escher's _Circle Limit_ prints: nodes are largest at the lens centre and
shrink towards the rim, which they never cross. Nodes squeezed small enough near the rim fade away, and nodes near the
lens centre shorten the rest length of their links, more the closer the lens comes. Repulsion, centering and collision
forces rebalance the layout around those shorter links, and linked nodes grow as they move into the lens.

Every graph navigates by clicking (tapping, on a touch screen). Pointing at a node highlights nothing; the first click
on a node highlights it, and a second click on it opens its page (or its URL, for an external link). Clicking one of
its highlighted neighbours highlights that one instead, and clicking anywhere else (empty space, or a node that isn't
highlighted) only clears the highlight. The highlight stays wherever the mouse goes until the next click. A node's
label is as good as the node: clicking or tapping a label does what clicking its node would. Labels are drawn over the
nodes, so where a label lies over another node, the label wins, unless the node under it is the highlighted one.

Highlighting a node creates a stronger focused view: the node is pinned in place and its incident links contract by up
to 90%. While it is highlighted, the physics runs in two separate groups: the highlighted node with its direct
neighbours, and everything else. Repulsion, collision and link springs act only within a group, so the neighbourhood
settles around the highlighted node without being pushed by the rest, and the rest neither pushes nor is held by it;
links between the two groups go slack. The highlighted group is pulled towards the highlighted node instead of the
middle of the graph, while the rest keeps its usual centre. The highlighted node itself stays where it was clicked: it
pushes and pulls its neighbours but is not moved by them. The canvas fit is held while it lasts, so the focused
neighbourhood is not zoomed back out.

Dragging a node (with `drag`) highlights it and keeps the graph in one group instead: its neighbours still gather around
it, and every link stays a spring, so the neighbours' own links pull the rest of the graph along behind them. The whole
graph comes to rest on the highlighted group's schedule once the node is held still, and the node stays highlighted
after it is let go.

The physics comes to rest while a node is highlighted: by default the rest of the graph stops after about two seconds
and the highlighted group after about one and a half, and nothing is recomputed until the highlight changes. The
neighbours aren't kept on screen: a busy node's neighbours settle where the physics puts them, some of them out of
sight, rather than bunching up inside the canvas. With a mouse, rest it near the edge to move the view to them
(`lensEdgePan`); clearing the highlight fits the whole graph back in.

- **`focus`** (default with a mouse) - as the mouse comes within `lensReach` pixels of the graph, the nodes drift
  towards it and those nearest the mouse grow, more the closer it gets. Once it's inside, the lens follows the pointer:
  the nodes under it grow and spread apart while the rest compress towards the edges. Crossing the edge crossfades
  between the two over `lensTransition` milliseconds. Nodes can still be dragged with a mouse. On a graph bigger than
  the canvas (see below), or while a highlighted node's neighbours lie out of sight, resting the mouse within
  `lensEdgePan` pixels of an edge moves the view that way, faster the nearer the edge, until the graph's own edge comes
  into view; it moves while a node is highlighted or dragged too.
- **`scroll`** (default on touch screens) - the `focus` lens with the mouse resting in the middle of the canvas for
  good: the same fitted graph and the same magnification, centred on the middle of the graph. Touch and drag scrolls
  the graph underneath the lens, with momentum, so nodes slide into the lens and grow, then out of it again; the graph
  stops once its edge reaches the centre. Nodes scrolled past the inset keep shrinking and fade out instead of piling up
  on the rim. A touch that stops the graph gliding after a fling only stops it. Scrolling works the same on the local
  and global graph, whatever the `drag` option says: `drag` only lets a mouse move nodes, and a finger never moves a
  node, with either lens. The first tap on a node (or its label) highlights it and eases it into the lens, where it
  stays until the next touch; tapping it again opens it. Tapping one of its highlighted neighbours selects that one
  instead. Tapping anywhere else (a node that isn't highlighted, or empty space) only clears the highlight, without
  selecting or moving anything. With nothing highlighted, tapping empty space brings that spot in. Only a tap
  highlights a node: scrolling doesn't highlight what passes under the centre, and the selection stays put while you
  scroll.

  A selected node is simulated exactly as a clicked one is with a mouse: pinned, its neighbourhood gathering round it
  apart from the rest of the graph, and the scale held while it lasts. Its neighbourhood's labels come and go with the
  lens just as every label does with nothing highlighted (they fade in as the lens makes their node bigger, out as it
  hides their node, and keep their plain size), so they don't crowd a small screen; only the labels of the rest of the
  graph fade out behind the highlight. As with a mouse, its neighbours aren't kept on screen: some may lie out of sight
  until you scroll to them. With `lensSpread` above 0, its neighbours are instead spread out round it, with at least
  that many pixels between them, so a busy node's links can each be followed and its neighbours tapped. They go on
  rings as close round the node as that gap allows, as many as fit inside the part of the lens that draws them in
  full; any left over go on rings further out, out of sight until you scroll towards them, spaced so they stand apart
  wherever you scroll to. A link to each one shows the way.

  A finger moves the graph `scrollSpeed` times as far as itself at the centre of the lens (2 by default), and a fling
  carries it as much further, so a big graph can be crossed in a few swipes.

`lens: "auto"` picks `scroll` when the main pointer is coarse (a touch screen) and `focus` otherwise. The global graph
opens as a square, so the lens has as much room in every direction.

### Big graphs

The physics keeps nodes about the same distance apart however many there are, so a graph with more nodes simply
takes up more room. Squeezing all of it into the canvas would pack the nodes tighter and tighter, so the graph is only
scaled down until each node has `nodeSpacing` pixels of room (40 by default): the side of the square each node would
get if the graph's area were shared out evenly. A graph that would be drawn tighter than that is drawn bigger than the
canvas instead, and the view shows part of it, starting at its middle. With the `focus` lens, rest the mouse near an
edge to move the view (`lensEdgePan`); the lens carries nodes past the inset on off the canvas rather than piling them
up on the rim. With the `scroll` lens, drag as usual.

Only the part of the graph round the view is simulated: a box one and a half times the size of the canvas, centred
on it. Nodes further out hold still, so a graph many times the size of the canvas costs little more than the part in
view. Moving nodes still feel the push of the still ones, so the edge of the simulated part neither drifts out nor
collapses in. The highlighted node's neighbours always move, so a neighbour out of sight slides in towards
it. The first layout is worked out with every node, before anything is held still.

### Zooming

With `zoom` on (the global graph's default), the mouse wheel zooms the graph in and out round the pointer, as does a
trackpad pinch; on a touch screen, two fingers pinch to zoom round the point between them, and drag the graph along
as they move. Lifting one finger carries on scrolling with the other. The zoom goes from `maxZoomOut` percent of the
size the graph is first drawn at (25 by default) to `maxZoomIn` percent (400). Zoomed out, a big graph that overflowed
the canvas may fit it after all; zoomed in, a small one overflows it, and the view moves as for any big graph
(`lensEdgePan`, or dragging). The lens magnifies the graph as zoomed. The view never shows past the graph's own edge,
so zooming near an edge of a graph that only just overflows moves the graph less than the pointer. Without `zoom` the
wheel scrolls the page as usual.

### The home button and the current page

The global graph opens on the current page: it is highlighted as if it had been clicked (its neighbourhood lit, with
`focusOnHover`, the rest dimmed), and the view centres on it as far as the graph allows. This is the same highlight
quartz-graph-intro gives its last intro page at the end of its finale, and it is simulated as a clicked page is (pinned,
its neighbourhood gathering round it apart from the rest), from the moment the graph's first layout has cooled. On a
touch screen the page is also brought to the centre of the lens and followed there until the next touch. The next
click or tap goes on as if the page had been clicked: on the page it opens it, on a neighbour it highlights that one,
and anywhere else it clears the highlight. The locate button (a crosshair, in the top right corner, beside the tag
toggle) does the same at any time, keeping the zoom as it is. The home button (a house, beside it) does the same for the
home page, `homePage` (a slug: `"index"`, the default, is the site's home page; a leading `/` and a `.md` ending are
ignored), and also zooms back to the size the graph was first drawn at; while the home page isn't in the graph (a
local graph far from it) it does nothing. `focusCurrent`, `locateButton` and `homeButton` turn each off (`false`), or on
for the local graph.

Every graph button shows what it does in a tooltip below it, on screens that can hover, and when focused from the
keyboard. The local graph's button that opens the global graph is drawn as an "expand" arrow pair.

### Tuning the lens

All of these go under `display`, separately for `localGraph` and `globalGraph`.

| Setting              | Default               | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lens`               | `"auto"`              | `"focus"`, `"scroll"`, or `"auto"` to pick by device.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lensMagnification`  | `3` (global `4`)      | How much bigger nodes are at the lens centre than in the plain layout, 1 to 16. Higher is a stronger zoom: the area under the lens spreads out more and the rest is squeezed harder against the rim. At 1 the lens does nothing.                                                                                                                                                                                                                                                                                                                                        |
| `lensReach`          | `1000`                | `focus` only. How many pixels outside the graph the mouse starts drawing nodes towards itself. The pull grows linearly from nothing at this distance to `lensPull` at the graph's edge. Inside, the lens magnifies instead, easing over without a jump. 0 turns the pull off.                                                                                                                                                                                                                                                                                           |
| `lensPull`           | `0.4` (global `0.9`)  | `focus` only. How strongly nodes move towards a mouse approaching from outside, 0 to 0.9. The lens runs in reverse: space contracts towards the point on the edge nearest the mouse, so nodes in the middle of the graph move furthest. Nodes grow by the inverse of the centre contraction nearest the mouse, easing back to normal size at the far rim.                                                                                                                                                                                                               |
| `lensLinkPull`       | `0.2`                 | How much links near the lens shorten their rest length, as a fraction of their normal length, 0 to 0.9. Every node near the lens shortens its links, more the closer the lens is. A highlighted node is pinned and this pull is amplified up to 90% on its incident links, and the highlighted neighbourhood and the rest are simulated separately (see Lens above). The D3 simulation balances link springs, repulsion, centering and collision forces, and the canvas fit is held until the highlight ends. 0 turns link contraction off.                             |
| `lensLinkPullRadius` | `300`                 | How close, in pixels from a node's edge, the lens centre has to come before the node starts pulling. The pull eases up from nothing at this distance to full on the node. Larger values make the effect start earlier and blend between more nodes.                                                                                                                                                                                                                                                                                                                     |
| `lensInset`          | `24`                  | Pixels between the canvas edge and the box nodes are confined to. Raise it if node edges still touch the border. Labels are also kept inside the canvas: they slide in from the sides and move above nodes near the bottom.                                                                                                                                                                                                                                                                                                                                             |
| `lensHideScale`      | `0.9` (global `0.95`) | When the lens shrinks a node below this fraction of its plain size it starts to fade, and it's gone at two thirds of it (0.6 by default). Higher hides more of the rim; 0 never hides nodes. Hiding grows with `lensMagnification`, since a stronger lens squeezes the rim harder.                                                                                                                                                                                                                                                                                      |
| `lensLabelRadius`    | `120` (global `300`)  | No text is drawn more than this many pixels from the lens centre, ever: labels fade out as their node nears the edge of that circle, and any text crossing it is cut off. This holds while a node is highlighted and with the mouse away from the graph too (the circle stays where the lens last was). 0 shows every label.                                                                                                                                                                                                                                            |
| `lensSmoothing`      | `0.7` (global `0.8`)  | How gently the `focus` lens follows the mouse and fades in and out, and how gently a tap on the `scroll` lens brings the selected node to the centre: 0 snaps to it, 0.95 drifts slowly after it.                                                                                                                                                                                                                                                                                                                                                                       |
| `lensTransition`     | `400`                 | `focus` only. Milliseconds the lens takes to blend between the pull outside the graph and the magnifying lens inside it when the mouse crosses the edge. The two layouts are crossfaded, so nodes grow steadily rather than shrinking back to their plain size half way. 0 switches at once.                                                                                                                                                                                                                                                                            |
| `nodeSpacing`        | `40` (global `60`)    | The least room the graph gives each node, in pixels: the side of the square each node would get if the graph's area were shared out evenly. A graph that would be drawn tighter is drawn bigger than the canvas, and the view shows part of it (see Big graphs). Raise it to spread big graphs out more, lower it to fit more of them in; 0 always fits the whole graph in the canvas, as before. Graphs drawn through the scripting API overflow the same way.                                                                                                         |
| `lensEdgePan`        | `60`                  | `focus` only, on a graph bigger than the canvas or while a highlighted node's neighbours lie out of sight. How close to an edge, in pixels, the mouse has to come for the view to move that way. It moves faster the nearer the edge, up to 0.8 of the canvas's shorter side a second, and stops once the graph's edge is in view. 0 never moves the view.                                                                                                                                                                                                              |
| `scrollSpeed`        | `2`                   | `scroll` only. How far the graph moves for each pixel a finger drags it, at the centre of the lens, and how far a fling carries it, as a multiple of the finger's own movement, 0.1 to 10. 1 keeps the graph under the finger at the centre.                                                                                                                                                                                                                                                                                                                            |
| `lensSpread`         | `0`                   | `scroll` only. The least gap, in pixels on screen, between the neighbours of the highlighted node, spread out round it in the order they already sit. They go on rings the same gap apart, the first as close as that allows but clear of the node, as many as fit no further out than where the lens still draws nodes in full (see `lensHideScale`). Any left over go on rings further out, out of sight until scrolled to, the same gap apart wherever they are brought into the centre of the lens. 0 leaves the neighbours to the physics, as on the `focus` lens. |

### Tuning the highlight

These time how the highlight of a clicked (or tapped) node fades, and how its physics comes to rest. `focusOnHover`
(on for the global graph) dims everything that isn't linked to the highlighted node.

| Setting                  | Default               | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `display.hoverFade`      | `250` (global `1000`) | Milliseconds the highlight takes to fade in and out: the highlighted neighbourhood's link colours and labels, and the dimming of the rest of the graph. Clicking straight from one node to a neighbour crossfades the two. 0 switches at once.                                                                                                                                                                                                                                                                                 |
| `forces.hoverRestHold`   | `1000`                | Milliseconds the rest of the graph keeps moving after a node is highlighted before it eases to a stop. While a node is dragged, the whole graph follows `hoverFocusHold` instead.                                                                                                                                                                                                                                                                                                                                              |
| `forces.hoverFocusHold`  | `500`                 | Milliseconds the highlighted or dragged node's neighbourhood keeps moving before it eases to a stop. Each move of a dragged node restarts the clock.                                                                                                                                                                                                                                                                                                                                                                           |
| `forces.hoverSettleFade` | `1000`                | Milliseconds either group takes to ease from moving to standing still, here and for `stopAfter` and `stopEnergy`. 0 stops it at once.                                                                                                                                                                                                                                                                                                                                                                                          |
| `forces.stopAfter`       | `10`                  | Seconds the physics runs before it is brought to a stop (easing out over `hoverSettleFade`, so stopped by then), counted from whatever last set it going: the graph loading, a highlight beginning or ending, a drag moving a node, nodes being revealed, or the lens pulling links in as the mouse, a zoom or a pan moves it (not nodes drifting into or out of its pull as the physics moves them, which never wakes the physics). Both groups (highlighted and rest) stop by then at the latest. 0 never stops it this way. |
| `forces.stopEnergy`      | `0.001`               | Percent of its peak energy at which the physics is brought to a stop (easing out over `hoverSettleFade`). The energy is the nodes' kinetic energy, the sum of their squared speeds, compared with the most it has been since whatever last set the physics going; the highlighted group and the rest are measured and stopped separately. See below for choosing a value. 0 never stops it this way.                                                                                                                           |

`stopAfter` and `stopEnergy` cap how long the graph keeps moving, which saves battery on big graphs. Energy goes as
speed squared, so `stopEnergy: 0.01` means "a hundredth of the fastest speed". The first layout starts with a burst
(the nodes spring apart from where d3 puts them), so it falls below a given share of its peak early: on a 150-node
test graph the default `0.001` ends the first layout after about 3 seconds instead of 6, with nodes a few pixels short of
where they would have settled, while `0.01` ends it after 2 seconds, up to 50 pixels short. While a node is highlighted
the physics is kept warm on purpose, so its energy levels off at a few percent of its peak rather than falling away:
there `hoverRestHold`, `hoverFocusHold` and `stopAfter` are what stop it.

These existing settings also change how the lens looks:

- `scale` spreads the graph out (above 1) or packs it in (below 1) before the lens is applied.
- `nodeSize` sets the plain node size that the lens magnifies or shrinks.
- `textFadeThreshold` and `fontSize` decide when labels fade in as their node grows, and how big they are. Labels grow
  with their node up to its plain size, then more slowly (by the square root), so text stays readable at high
  magnification. While a node is highlighted, it and its direct neighbours are labelled at a readable size and every
  other label fades out, regardless of `focusOnHover`; `lensLabelRadius` still applies. On the `scroll` lens the
  highlighted labels keep their plain look instead (see Lens above). No labels are drawn at all unless the mouse is over
  the graph (or a finger or button is down on it): they fade in as it enters and out as it leaves, over
  `lensTransition` milliseconds. Touch-only screens, which have no mouse, always show them. A label can be clicked as
  its node can, once it is at least a third opaque.
- `organicBlend` sets the membrane's smoothing, a fixed number of pixels; lower it if a squeezed rim looks spongy.
- `cellSize` is fixed in pixels too, so nodes squeezed together near the rim pack into cells.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    options:
      globalGraph:
        display:
          lens: focus
          lensMagnification: 8 # a very strong zoom
          lensReach: 120 # start drawing nodes in from further away
          lensPull: 0.6 # and draw them in harder
          lensLinkPull: 0.8 # pull the focused node's links in tight
          lensHideScale: 0.75 # hide fewer nodes at the rim
          lensLabelRadius: 0 # label everything
      localGraph:
        display:
          lens: scroll # Apple Watch-style everywhere
          lensMagnification: 3
```

## External Links

Every `http`/`https` link in a page gets its own node, connected to the pages that link to it. Two links to
different GitHub repositories are two nodes, and links to the same URL (ignoring any `#fragment`) share one.

- External link nodes are drawn as **hollow diamonds** outlined in the `--secondary` colour, so they stand apart from
  pages (filled circles) and tags (hollow circles).
- The label is the link's text. If a link has no text, or its text is the URL itself, the label is the URL's host and
  path. When several pages link to the same URL with different text, the first one found is used.
- Clicking an external link node opens the URL in a new tab.

External link nodes are on by default. Turn them off for either graph with `showExternalLinks`:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        showExternalLinks: false
```

## Image Links

A link with an image inside it turns the node it points to into that image. Both page and external links work:

```markdown
[![](covers/book.png)](Reading List)
[![[logo.png]]](https://example.com)
```

- The node keeps its shape, a circle for a page or a diamond for an external link, and shows the image inside a ring
  of the node's usual colour (`--secondary` for the current page and external links, `--tertiary` for visited pages and
  for tags whose tag page has been visited, `--gray` otherwise). It has **no label**.
- A picture with a transparent background, such as a logo, is shown whole: centred on its visible part and made as big
  as fits inside the ring, so its transparent margin is ignored and nothing is cut off by the circle or diamond. An
  opaque picture, such as a photo, covers the node instead, cropped to its centred square.
- An SVG keeps its own shape. One with only a `viewBox` (no `width` and `height`) is given the size of its `viewBox`
  before it is drawn, since browsers otherwise pick a size for it (often 300 x 150) and can stretch it to that.
- Image nodes are `display.imageSize` times (2 by default) the size of a plain node with the same links, so the
  image can be made out.
- When several links give one node an image, the first one found is used. The image belongs to the node, so it shows
  in every graph the node appears in.
- Until its image loads the node is drawn as usual, with its label. If the image can't be loaded it stays that way.
  Images from another site are only drawn if that site sends CORS headers (WebGL can't draw images it may not read).
- A link with only an image and no text, to an external URL, takes the image's alt text as its label when it has to
  fall back to one.

Image links are on by default. Turn them off for either graph with `showLinkImages`:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        showLinkImages: false
        display:
          imageSize: 3
```

## Canvas Size

Set `width` and `height` on either graph. Numbers are pixels; strings can be any CSS length.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:quartz-community/graph
    enabled: true
    options:
      localGraph:
        height: 400
      globalGraph:
        width: 90vw
        height: 85vh
```

Left unset, both graphs are square. The local graph fills the sidebar's width, up to 24rem where the sidebar
becomes a wide row on tablets, and the global graph is `min(80vw, 80vh)` (`min(90vw, 80vh)` on narrow screens). The
lens is round, so a square shows it evenly in every direction. A local `width` alone keeps the graph square at that
width; a `height` alone gives a full-width box that tall. A size set here replaces the narrow-screen size too, and the
global graph never grows past the screen.
The canvas is sized when the graph is drawn, so a size relative to the window applies on the next page load or
navigation.

## Default Behavior

### Local Graph

By default, the local graph:

- Shows 1 level of connections (direct links only)
- A click (or tap) highlights a node and a second click opens it, as on every graph
- Dragging nodes off
- An "expand" button in the top right corner opens the global graph
- No zooming: the mouse wheel scrolls the page
- Lens picked by device (`focus` with a mouse, `scroll` on touch)
- Tags shown as nodes
- External links shown as nodes
- Square, as wide as the sidebar (up to 24rem)
- Displays on the right side of pages

### Global Graph

By default, the global graph:

- Shows all connections (depth: -1)
- Opens in a square modal when clicking the expand button
- Keyboard shortcut: `Ctrl/Cmd + G`
- Opens on the current page, highlighted; a home button brings you back to it
- A click highlights a node and a second click opens it; taps on a touch screen do the same
- Zooms with the mouse wheel, a trackpad pinch or two fingers, from 25% to 400%
- Dims the nodes not connected to the highlighted one (`focusOnHover`)
- External links shown as nodes
- Click outside or press Escape to close

## How It Works

The Graph component fetches connection data from `/static/contentIndex.json` (generated by the ContentIndex emitter).
Each frame then runs in two stages:

1. **Compute** - the graph model is built once from the content index (`layout.ts`). Each frame, a D3 force
   simulation steps the node positions (only round the view, for a graph bigger than the canvas), the layout is
   fitted to the canvas (or drawn bigger than it, see Big graphs) and placed through the lens (`lens.ts`),
   and `scene.ts` turns the placed nodes and highlight into flat instance buffers in screen pixels, one per render
   pass. This stage is plain data with no WebGL, and is unit tested.
2. **Render** - `renderer.ts` uploads those buffers and draws everything into one WebGL2 canvas, back to front: for
   the background and then the highlight, the organic membrane (or plain lines), arrows and nodes; then labels. Labels are rasterised once into a texture atlas
   (`labels.ts`) and drawn as one batch. Shaders live in `shaders.ts`.

Frames are only drawn while something changes. Once the physics has settled and nothing is moving or fading, the
graph stops asking the browser for frames until the mouse, a touch, a director or an image loading wakes it. While the
canvas is scrolled off screen the physics keeps running, so the layout is settled by the time it comes into view, but
nothing is drawn. The membrane's canvas-wide passes are clipped to the box each layer's shapes can reach, so a small
highlight costs little. All shaders are compiled at once; where the browser supports `KHR_parallel_shader_compile`, the
page never waits for them, and the graph appears once they are ready. A theme change recolours the graph in place rather
than drawing it again.

D3 is loaded from a CDN when the graph is first rendered, and is used only for physics.
The graph needs WebGL2, and shows a message in browsers without it.

Quartz's link crawler only records links between pages, so this plugin is also an emitter: it collects each page's
external links and writes them to `/static/graphExternalLinks.json`, which the graph fetches when external link nodes are
shown. The file isn't written when both graphs set `showExternalLinks: false`. It also writes
`/static/graphLinkImages.json`, the image of each node a link with an image inside points to, unless both graphs set
`showLinkImages: false`. The images are fetched in the browser (an SVG is given its own size first), each drawn into a
square layer of a texture array (`images.ts`) with its own mipmaps, which the node shader samples.

> [!info]
> Graph View requires the `ContentIndex` emitter plugin to be present in your Quartz configuration.

## Scripting API

Other plugins can draw a graph of their own with this plugin's renderer, and direct it: start with a few nodes,
reveal the rest over time, react to the node highlighted by a click or tap. [quartz-graph-intro](https://github.com/cosmicpotato137/quartz-graph-intro)
uses it for an intro page. The API is ready once the graph script has loaded d3; it dispatches `quartz-graph:ready`
on `document` then.

```ts
// `container`: an element with a fixed size, with the graph options (as for `localGraph`) in `data-cfg`.
// `slug`: the simplified slug drawn as the current page. Resolves to a function that removes the graph again.
const cleanup = await window.quartzGraph.render(container, "intro/hi", {
  baseConfig: "global", // start from the site's global (or "local") graph settings, under the container's
  initial: ["intro/hi"], // node IDs (simplified slugs) shown at first; leave out to show every node
  revealFade: 600, // ms a revealed node takes to fade in
  stableFit: true, // keep the canvas-sized box round the origin in view, so a small graph isn't zoomed in on
  spacing: 0.5, // lay nodes out half as far apart as the settings would (links, repulsion, collision); see spacing()
  // A graph too big for the canvas overflows it as the local and global graphs do (`nodeSpacing`, `lensEdgePan`).
  canOpen: (id) => id !== "intro/hi", // whether clicking a node opens it
  zoom: false, // whether it can be zoomed from the start (if its `zoom` option allows); see allowZoom
  onHover: (id) => {}, // the highlighted node changed: clicked or tapped, focused, or null (none); start of a frame
  attach: (graph) => {
    // Called once, before the first frame.
    // Draw a node towards the mouse, up to 90 screen px/s, never drawn outside a 200px box at the centre;
    // follow(null) stops.
    graph.follow("intro/hi", 90, 200);
    // Have the lens behave as if the mouse were outside the canvas: it pulls the graph towards the mouse (by
    // how far the mouse is outside `box`, a size in px at the centre; default the canvas) as strongly as
    // `pull` (default lensPull; 0: the plain fitted graph), and the fit isn't held while a node is highlighted.
    graph.lensOutside({ box: 200 });
    graph.lensOutside(false); // as usual again
    // Magnify 1.5 times at the lens centre in place of lensMagnification (1: the plain fitted graph), easing there
    // over 1000 ms (default lensTransition); magnify(null) goes back to lensMagnification.
    graph.magnify(1.5, 1000);
    graph.lensMode(); // "focus" (follows the mouse) or "scroll" (touch screens)
    // Clear the highlight; on touch screens, also ease back to the graph's centre.
    graph.unfocus();
    // Highlight a node, and simulate it, as a click (or tap) selecting it does; on touch screens, also bring it to the
    // centre as a tap does. The next press or touch lets go of it, and goes on as it would with the node clicked.
    // focus(null) clears it as unfocus() does.
    graph.focus("intro/hi");
    // Always show a node's label, even outside lensLabelRadius, except while another node's neighbourhood is
    // highlighted and this node isn't in it.
    graph.pinLabel("intro/hi", true);
    // Fade nodes in, each budding off its parent. While a node is highlighted, those revealed are kept where the lens draws
    // them at least their plain size, unlike its other neighbours, which may lie out of sight (on touch screens, where
    // a finger can scroll to them, revealed nodes may too).
    graph.reveal(["about", "notes"], { about: "intro/hi" });
    graph.reveal(["next"], "intro/hi", { fade: 250, pop: true }); // pop in: grow past full size, flung out
    graph.reveal(["more"], "intro/hi", { pop: true, centre: true }); // pop in at the middle of the canvas
    // Lay nodes out unseen first, on a copy of the physics, while the graph on screen goes on as it was. Then they come
    // into play there, the view staying where it is, and each fades in the first time it is on the canvas.
    graph.reveal(["far", "away"], { far: "about", away: "far" }, { whenSeen: true });
    // reveal() returns a promise that resolves once the nodes are in: faded in (with whenSeen, those on the canvas once
    // laid out), or the graph torn down.
    graph.reveal(["last"], "about").then(() => graph.pinLabel("last", true));
    graph.setStableFit(false); // fit the graph as the local and global graphs do
    // Lay the graph out as far apart as its settings say again (or `s` times that); the layout eases to it.
    graph.spacing(1);
    graph.allowZoom(true); // let it be zoomed (if its `zoom` option allows); false stops it
    graph.nodes(); // every node: { id, text, tag, external }
    graph.links(); // every link: [source, target]
    graph.isRevealed("about");
    graph.positions(); // { id: [x, y] } in world coordinates; pass back as `positions` to redraw in place
    graph.hovered(); // the highlighted node, or null
  },
});
```

`baseConfig` reads `static/graphConfig.json`, which the plugin's emitter writes: the local and global graph settings
exactly as the Graph component uses them. The caller owns the container: the graph doesn't redraw it on navigation or a
resize. A theme change recolours it in place (`window.quartzGraph.recolours` is true for graph versions that do). Without a
director the local and global graphs behave exactly as before. A directed graph has no home button and doesn't
highlight the current page by itself (`homeButton` and `focusCurrent` are ignored): the director decides that.

## Development

This is a first-party Quartz community plugin. It serves as both:

1. A production-ready Graph View component
2. A reference implementation for building Quartz community plugins

To build locally:

```bash
npm install
npm run build
```

The built `dist/` folder is committed so Quartz can use it as-is when installing the plugin from git, without
installing dependencies or building. Run `npm run build` and commit `dist/` along with any source change; CI fails if
they are out of sync.

## Documentation

See the [Quartz documentation](https://quartz.jzhao.xyz/features/graph%20view) for more information.

## License

MIT
