# Quartz Dandelion

An organic graph view for [Quartz](https://quartz.jzhao.xyz/). Spun off from [Quartz Community Graph](https://github.com/quartz-community/graph).

## Features

- **Local & Global Views** - See connections to the current page or explore the entire graph.
- **Interactive Exploration** - Clicking nodes highlights their neighbors, making the graph easy to traverse.
- **Responsive Navigation** - No more click and drag! Moving the mouse pans and zooms automatically.
- **Smooth Animations** - D3 force simulation, drawn by a single WebGL2 canvas.
- **External Links** - All links appear on the graph, not just internal ones.
- **Useful Buttons** - Home and Locate buttons that center tha graph on the homepage or the current page.
- **Keyboard Shortcuts** - `Ctrl/Cmd + G` toggles the global graph.

<!--
- **Zoom** - Wheel, trackpad pinch or two-finger pinch zooms the global graph in and out, within set limits
- **Click to Navigate** - A click (or tap) on a node or its label highlights it and its neighbours; a second click opens it
- 🏠 **Home Button** - The global graph opens on the current page, highlighted, and a button brings you back to it
- 💾 **Visited Tracking** - Highlights pages you've already visited
-->

## Installation

```bash
npx quartz plugin add github:cosmicpotato137/quartz-dandelion
```

## Usage

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
    enabled: true
    layout:
      position: right
      priority: 10
```

The local and global graphs are configured separately. Each has `display` and `forces` groups that control the look and behavior of the graph:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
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

For advanced use cases, override in TypeScript:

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

Each option goes under `localGraph` or `globalGraph`, so the two graphs are set separately; those
written `display.x` or `forces.x` go in that graph's `display` or `forces` group. A default
written `1` (global `-1`) differs between the local and the global graph. A number outside its
range is clamped to it.

| Option                      | Default                                                     | Range                               | Description                                                                                                                                                                                                                 |
| --------------------------- | ----------------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `depth`                     | `1` (global `-1`)                                           | -1 or more                          | How many links from the current page to show. -1 shows every page.                                                                                                                                                          |
| `focusNodes`                | `false` (global `true`)                                     |                                     | On, a click (or tap) on a node highlights it and dims everything not linked to it, and a second click opens it. Off, a click opens it straight away (see Lens).                                                             |
| `drag`                      | `false` (global `true`)                                     |                                     | Click and drag nodes to move them with a mouse. Always off on touch screens, where dragging scrolls the graph.                                                                                                              |
| `zoom`                      | `false` (global `true`)                                     |                                     | Zoom with the mouse wheel, a trackpad pinch or two fingers (see Zooming). Off, the wheel scrolls the page.                                                                                                                  |
| `maxZoomIn`                 | `400`                                                       | 100 to 1600                         | With `zoom`, how far the graph zooms in, as a percentage of the size it is first drawn at.                                                                                                                                  |
| `maxZoomOut`                | `25`                                                        | 1 to 100                            | With `zoom`, how far the graph zooms out, as a percentage of the size it is first drawn at.                                                                                                                                 |
| `homeButton`                | `false` (global `true`)                                     |                                     | Show a home button that highlights `homePage`, centres it and zooms back to the first size.                                                                                                                                 |
| `homePage`                  | `"index"`                                                   |                                     | The slug of the page the home button goes to. A leading `/` and a `.md` ending are ignored.                                                                                                                                 |
| `locateButton`              | `false` (global `true`)                                     |                                     | Show a button that highlights and centres the current page.                                                                                                                                                                 |
| `focusCurrentOnOpen`        | `false` (global `true`)                                     |                                     | Highlight the current page when the graph opens, and centre the view on it.                                                                                                                                                 |
| `showTags`                  | `true`                                                      |                                     | Show tags as nodes. On a tag page, the tag is always shown.                                                                                                                                                                 |
| `tagToggle`                 | `true`                                                      |                                     | Show a button that hides tags and recomputes the graph. On a tag page, the tag is always shown.                                                                                                                             |
| `showExternalLinks`         | `true`                                                      |                                     | Show external (http/https) links as hollow diamond nodes (see External Links).                                                                                                                                              |
| `showLinkImages`            | `true`                                                      |                                     | Draw a node as an image when a link to it wraps an image (see Image Links).                                                                                                                                                 |
| `scale`                     | `1`                                                         | 0.1 to 3                            | How spread out the graph is before the lens is applied: above 1 spreads it out, below 1 packs it in.                                                                                                                        |
| `fontSize`                  | `1`                                                         | 0.2 to 2                            | Label font size, as a multiple of 15px.                                                                                                                                                                                     |
| `width`                     | the sidebar's width, up to 24rem (global `min(80vw, 80vh)`) | a number of pixels, or a CSS length | Canvas width (see Canvas Size).                                                                                                                                                                                             |
| `height`                    | the same as the width                                       | a number of pixels, or a CSS length | Canvas height (see Canvas Size).                                                                                                                                                                                            |
| `display.arrows`            | `false`                                                     |                                     | Draw arrowheads showing which way each link points.                                                                                                                                                                         |
| `display.textFadeThreshold` | `1`                                                         | -3 to 3                             | How much a node must be enlarged on screen, as a power of 2, before its label shows. A lower threshold shows labels on smaller nodes.                                                                                       |
| `display.labelWidth`        | `10`                                                        | 0 to 40                             | The widest a line of a label may be, in ems, before the text wraps onto the next line. 0 never wraps.                                                                                                                       |
| `display.labelBackground`   | `0.6`                                                       | 0 to 1                              | Opacity of the box in the background colour behind each label. 0 draws no box.                                                                                                                                              |
| `display.nodeSize`          | `1`                                                         | 0.1 to 5                            | Node size multiplier: the plain size that the lens magnifies or shrinks.                                                                                                                                                    |
| `display.linkThickness`     | `3` (global `5`)                                            | 0.1 to 10                           | Link thickness multiplier.                                                                                                                                                                                                  |
| `display.imageSize`         | `1`                                                         | 0.5 to 5                            | How much bigger a node drawn as an image is than a plain node with the same links.                                                                                                                                          |
| `display.graphStyle`        | `"cells"`                                                   | `"cells"`, `"goo"` or `"none"`      | `"cells"`: a membrane divided into polygonal cells by straight walls. `"goo"`: a smooth membrane. `"none"`: plain lines (see Organic Rendering).                                                                            |
| `display.cellSize`          | `10`                                                        | 0 to 60                             | `"cells"` only: pixels each cell reaches past its node. Bigger cells meet more neighbours, so more walls.                                                                                                                   |
| `display.organicBlend`      | `1`                                                         | 0.2 to 4                            | How far apart shapes start melting together, as a multiple of the default. Lower it if a dense graph looks spongy.                                                                                                          |
| `display.organicGlow`       | `0.25`                                                      | 0 to 1                              | Opacity of the soft halo around the membrane. The highlight has none. 0 draws no halo.                                                                                                                                      |
| `display.lensMode`          | `"auto"`                                                    | `"auto"`, `"follow"` or `"fixed"`   | `"follow"`: the lens follows the mouse. `"fixed"`: it stays at the centre of the canvas and the graph is dragged under it. `"auto"` picks `"fixed"` on touch screens and `"follow"` otherwise (see Lens).                   |
| `display.lensMagnification` | `3` (global `4`)                                            | 1 to 16                             | How much bigger nodes are at the lens centre than in the plain layout. Higher spreads out the area under the lens more and squeezes the rest harder against the rim. 1 turns the lens off.                                  |
| `display.lensReach`         | `500`                                                       | 0 to 1000                           | `"follow"` only: how many pixels outside the graph the mouse starts drawing nodes towards itself. The pull grows from nothing at this distance to `lensPull` at the graph's edge. 0 turns the pull off.                     |
| `display.lensPull`          | `0.4` (global `0.85`)                                       | 0 to 0.9                            | `"follow"` only: how strongly nodes move towards a mouse approaching from outside. Space contracts towards the point on the edge nearest the mouse, and the nodes nearest it grow.                                          |
| `display.lensInset`         | `25`                                                        | 0 to 100                            | Pixels between the canvas edge and the box nodes are kept in (at most a third of the canvas). Raise it if node edges still touch the border.                                                                                |
| `display.lensHideScale`     | `0.9` (global `0.95`)                                       | 0 to 1                              | When the lens shrinks a node below this fraction of its plain size it starts to fade, and it is gone at two thirds of it. 0 never hides nodes.                                                                              |
| `display.lensSmoothing`     | `70` (global `65`)                                          | 0 to 95                             | How gently the `"follow"` lens follows the mouse, and a tap on the `"fixed"` lens brings its node to the centre: the percentage of the way still to go that the lens keeps each frame (at 60 fps). 0 snaps to it.           |
| `display.lensTransition`    | `500`                                                       | 0 to 2000                           | `"follow"` only: milliseconds the lens takes to blend in or out as the mouse crosses the edge of the graph. Labels fade in and out at the same pace. 0 switches at once.                                                    |
| `display.scrollSpeed`       | `2`                                                         | 0.1 to 10                           | `"fixed"` only: how far the graph moves for each pixel a finger drags it (and how far a fling carries it), at the centre of the lens. 1 keeps the graph under the finger.                                                   |
| `display.nodeSpacing`       | `40` (global `60`)                                          | 0 to 200                            | The least room the graph gives each node, in pixels. A graph that would be drawn tighter is drawn bigger than the canvas, and the view shows part of it (see Big graphs). 0 always fits the whole graph in the canvas.      |
| `display.lensEdgePan`       | `60`                                                        | 0 to 200                            | `"follow"` only, on a graph bigger than the canvas or while a highlighted node's neighbours lie out of sight: how close to an edge, in pixels, the mouse has to come for the view to move that way. 0 never moves the view. |
| `display.hoverFade`         | `250` (global `1000`)                                       | 0 to 2000                           | Milliseconds the highlight of a clicked node takes to fade in and out: its neighbourhood's colours and labels, and the dimming of the rest. 0 switches at once.                                                             |
| `forces.centreForce`        | `0.52`                                                      | 0 to 1                              | Pull nodes towards the centre.                                                                                                                                                                                              |
| `forces.repelForce`         | `10` (global `12`)                                          | 0 to 20                             | Push nodes and tags away from one another.                                                                                                                                                                                  |
| `forces.linkForce`          | `0.5` (global `0.65`)                                       | 0 to 1                              | Pull linked nodes towards each other.                                                                                                                                                                                       |
| `forces.linkDistance`       | `30` (global `250`)                                         | 30 to 500                           | The length that links settle at.                                                                                                                                                                                            |
| `forces.simulationStopTime` | `1000`                                                      | 0 to 10000                          | Milliseconds the physics takes to ease to a stop once `stopAfter` or `stopEnergy` stops it. 0 stops it at once.                                                                                                             |
| `forces.stopAfter`          | `5`                                                         | 0 to 60                             | Seconds the physics runs before it is brought to a stop, counted from whatever last set it going: the graph loading, a highlight beginning or ending, a drag, or nodes being revealed. 0 never stops it this way.           |
| `forces.stopEnergy`         | `0.001`                                                     | 0 to 100                            | Percent of its peak energy at which the physics is brought to a stop (see Stopping the physics). 0 never stops it this way; 100 stops it at once.                                                                           |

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

With the default `graphStyle: cells`, each node's blob is also a light cell, `cellSize` pixels bigger than the node,
and the goo is divided between neighbouring cells by straight walls, like bubbles packed into it. Where nodes are
packed close, the walls divide the goo into polygons, mostly five- and six-sided; where they are spread out, a node
keeps a round blob, and a wall crosses a short link where its two cells meet. Walls fade out a couple of dozen pixels
from their cells, so long links stay smooth. On a light theme the walls take the page's background colour, so they
read as light gaps between the cells; on a dark theme they are a darker film. `graphStyle: goo` draws the smooth goo
without cells, and `graphStyle: none` draws plain lines.

While a node is highlighted, its links and neighbours are drawn as a separate membrane on top of the rest of the graph, so
nothing in the background melts into the highlight or is drawn over it, and the highlight has no halo, so its edges stay
crisp. Nodes and links that aren't highlighted are faded towards the background colour rather than made see-through.

Every node also grows with its number of links, starting from the first one, up to a cap.

Its options are `display.graphStyle`, `display.cellSize`, `display.organicBlend` and `display.organicGlow` (see
Configuration Options).

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
    options:
      globalGraph:
        display:
          cellSize: 16 # bigger cells, more walls
          organicGlow: 0 # no halo
      localGraph:
        display:
          graphStyle: goo # smooth, no cells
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
shrink towards the rim, which they never cross. Nodes squeezed small enough near the rim fade away.

Every graph navigates by clicking (tapping, on a touch screen). Pointing at a node highlights nothing. With
`focusNodes` (on for the global graph), the first click on a node highlights it and dims everything not linked to it,
and a second click on it opens its page (or its URL, for an external link). Clicking one of its highlighted neighbours
highlights that one instead, and clicking anywhere else (empty space, or a node that isn't highlighted) only clears the
highlight. The highlight stays wherever the mouse goes until the next click. Without `focusNodes` (the local graph's
default), a click on a node opens it straight away, and a click on empty space clears any highlight the buttons made. A
node's label is as good as the node: clicking or tapping a label does what clicking its node would. Labels are drawn
over the nodes, so where a label lies over another node, the label wins, unless the node under it is the highlighted
one.

Highlighting a node creates a focused view: the node is pinned in place, and while it is highlighted, the physics runs
in two separate groups: the highlighted node with its direct neighbours, and everything else. Repulsion, collision and link springs act only within a group, so the neighbourhood
settles around the highlighted node without being pushed by the rest, and the rest neither pushes nor is held by it;
links between the two groups go slack. The highlighted group is pulled towards the highlighted node instead of the
middle of the graph, while the rest keeps its usual centre. The highlighted node itself stays where it was clicked: it
pushes and pulls its neighbours but is not moved by them. The canvas fit is held while it lasts, so the focused
neighbourhood is not zoomed back out.

Dragging a node (with `drag`) keeps the graph in one group instead. With `focusNodes` it also highlights the node: its
neighbours still gather around it, and every link stays a spring, so the neighbours' own links pull the rest of the
graph along behind them, and the node stays highlighted after it is let go. Without `focusNodes` the node is only moved.
The whole graph comes to rest `stopAfter` seconds after the node was last moved.

The physics comes to rest while a node is highlighted: the highlighted group and the rest of the graph each stop by
`stopAfter` seconds after the highlight began (5 by default), easing out over `simulationStopTime`, and nothing is
recomputed until the highlight changes. The neighbours aren't kept on screen: a busy node's neighbours settle where the physics puts them, some of them out of
sight, rather than bunching up inside the canvas. With a mouse, rest it near the edge to move the view to them
(`lensEdgePan`); clearing the highlight fits the whole graph back in.

- **`follow`** (default with a mouse) - as the mouse comes within `lensReach` pixels of the graph, the nodes drift
  towards it and those nearest the mouse grow, more the closer it gets. Once it's inside, the lens follows the pointer:
  the nodes under it grow and spread apart while the rest compress towards the edges. Crossing the edge crossfades
  between the two over `lensTransition` milliseconds. Nodes can still be dragged with a mouse. On a graph bigger than
  the canvas (see below), or while a highlighted node's neighbours lie out of sight, resting the mouse within
  `lensEdgePan` pixels of an edge moves the view that way, faster the nearer the edge, until the graph's own edge comes
  into view; it moves while a node is highlighted or dragged too.
- **`fixed`** (default on touch screens) - the `follow` lens with the mouse resting in the middle of the canvas for
  good: the same fitted graph and the same magnification, centred on the middle of the graph. Touch and drag scrolls
  the graph underneath the lens, with momentum, so nodes slide into the lens and grow, then out of it again; the graph
  stops once its edge reaches the centre. Nodes scrolled past the inset keep shrinking and fade out instead of piling up
  on the rim. A touch that stops the graph gliding after a fling only stops it. Scrolling works the same on the local
  and global graph, whatever the `drag` option says: `drag` only lets a mouse move nodes, and a finger never moves a
  node, with either lens. With `focusNodes`, the first tap on a node (or its label) highlights it and eases it into
  the lens, where it stays until the next touch; tapping it again opens it. Tapping one of its highlighted neighbours
  selects that one instead. Tapping anywhere else (a node that isn't highlighted, or empty space) only clears the
  highlight, without selecting or moving anything. Without `focusNodes`, the first tap on a node opens it. With nothing
  highlighted, tapping empty space brings that spot in. Only a tap highlights a node: scrolling doesn't highlight what
  passes under the centre, and the selection stays put while you scroll.

  A selected node is simulated exactly as a clicked one is with a mouse: pinned, its neighbourhood gathering round it
  apart from the rest of the graph, and the scale held while it lasts. Its neighbourhood's labels come and go with the
  lens just as every label does with nothing highlighted (they fade in as the lens makes their node bigger, out as it
  hides their node, and keep their plain size), so they don't crowd a small screen; only the labels of the rest of the
  graph fade out behind the highlight. As with a mouse, its neighbours aren't kept on screen: some may lie out of sight
  until you scroll to them.

  A finger moves the graph `scrollSpeed` times as far as itself at the centre of the lens (2 by default), and a fling
  carries it as much further, so a big graph can be crossed in a few swipes.

`lensMode: "auto"` picks `fixed` when the main pointer is coarse (a touch screen) and `follow` otherwise. The global
graph opens as a square, so the lens has as much room in every direction.

### Big graphs

The physics keeps nodes about the same distance apart however many there are, so a graph with more nodes simply
takes up more room. Squeezing all of it into the canvas would pack the nodes tighter and tighter, so the graph is only
scaled down until each node has `nodeSpacing` pixels of room (40 locally, 60 globally): the side of the square each node would
get if the graph's area were shared out evenly. A graph that would be drawn tighter than that is drawn bigger than the
canvas instead, and the view shows part of it, starting at its middle. With the `follow` lens, rest the mouse near an
edge to move the view (`lensEdgePan`); the lens carries nodes past the inset on off the canvas rather than piling them
up on the rim. With the `fixed` lens, drag as usual.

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

The global graph opens on the current page: it is highlighted as if it had been clicked (its neighbourhood lit, the rest
dimmed), and the view centres on it as far as the graph allows. This is the same highlight
quartz-graph-intro gives its last intro page at the end of its finale, and it is simulated as a clicked page is (pinned,
its neighbourhood gathering round it apart from the rest), from the moment the graph's first layout has cooled. On a
touch screen the page is also brought to the centre of the lens and followed there until the next touch. The next
click or tap goes on as if the page had been clicked: on the page it opens it, on a neighbour it highlights that one
(without `focusNodes`, a click on any node opens it), and anywhere else it clears the highlight. The locate button (a crosshair, in the top right corner, beside the tag
toggle) does the same at any time, keeping the zoom as it is. The home button (a house, beside it) does the same for the
home page, `homePage` (a slug: `"index"`, the default, is the site's home page; a leading `/` and a `.md` ending are
ignored), and also zooms back to the size the graph was first drawn at; while the home page isn't in the graph (a
local graph far from it) it does nothing. `focusCurrentOnOpen`, `locateButton` and `homeButton` turn each off
(`false`), or on for the local graph.

Every graph button shows what it does in a tooltip below it, on screens that can hover, and when focused from the
keyboard. The local graph's button that opens the global graph is drawn as an "expand" arrow pair.

### Stopping the physics

`forces.stopAfter`, `forces.stopEnergy` and `forces.simulationStopTime` decide when the physics comes to rest. The
energy that `stopEnergy` measures is the nodes' kinetic energy, the sum of their squared speeds, compared with the most
it has been since whatever last set the physics going; the highlighted group and the rest are measured and stopped
separately.

`stopAfter` and `stopEnergy` cap how long the graph keeps moving, which saves battery on big graphs. Energy goes as
speed squared, so `stopEnergy: 0.01` means "a hundredth of the fastest speed". The first layout starts with a burst
(the nodes spring apart from where d3 puts them), so it falls below a given share of its peak early: on a 150-node
test graph the default `0.001` ends the first layout after about 3 seconds instead of 6, with nodes a few pixels short of
where they would have settled, while `0.01` ends it after 2 seconds, up to 50 pixels short. While a node is highlighted
the physics is kept warm on purpose, so its energy levels off at a few percent of its peak rather than falling away:
there `stopAfter` is what stops it.

### Tuning the lens

The lens options are under `display` (see Configuration Options). These other settings also change how the lens looks:

- `scale` spreads the graph out (above 1) or packs it in (below 1) before the lens is applied.
- `nodeSize` sets the plain node size that the lens magnifies or shrinks.
- `textFadeThreshold` and `fontSize` decide when labels fade in as their node grows, and how big they are. With the
  default threshold of 1, a label shows once its node is drawn at least twice its size, so labels show round the lens
  centre and fade out towards the rim. Labels grow with their node up to its plain size, then more slowly (by the
  square root), so text stays readable at high magnification. While a node is highlighted, it and its direct
  neighbours are labelled at a readable size and every other label fades out. On the `fixed` lens the highlighted
  labels keep their plain look instead (see Lens above). No labels are drawn at all unless the mouse is over
  the graph (or a finger or button is down on it): they fade in as it enters and out as it leaves, over
  `lensTransition` milliseconds. Touch-only screens, which have no mouse, always show them. A label can be clicked as
  its node can, once it is at least a third opaque.
- `organicBlend` sets the membrane's smoothing, a fixed number of pixels; lower it if a squeezed rim looks spongy.
- `cellSize` is fixed in pixels too, so nodes squeezed together near the rim pack into cells.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
    options:
      globalGraph:
        display:
          lensMode: follow
          lensMagnification: 8 # a very strong zoom
          lensReach: 120 # start drawing nodes in from nearer the graph
          lensPull: 0.6 # and draw them in less hard
          lensHideScale: 0.75 # hide fewer nodes at the rim
          textFadeThreshold: -1 # label nearly everything
      localGraph:
        display:
          lensMode: fixed # Apple Watch-style everywhere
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
  - source: github:cosmicpotato137/quartz-dandelion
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
- Image nodes are `display.imageSize` times the size of a plain node with the same links (1 by default: the same size;
  raise it so the image can be made out).
- When several links give one node an image, the first one found is used. The image belongs to the node, so it shows
  in every graph the node appears in.
- Until its image loads the node is drawn as usual, with its label. If the image can't be loaded it stays that way.
  Images from another site are only drawn if that site sends CORS headers (WebGL can't draw images it may not read).
- A link with only an image and no text, to an external URL, takes the image's alt text as its label when it has to
  fall back to one.

Image links are on by default. Turn them off for either graph with `showLinkImages`:

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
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
  - source: github:cosmicpotato137/quartz-dandelion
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

## Default Behaviour

### Local Graph

By default, the local graph:

- Shows 1 level of connections (direct links only)
- A click (or tap) on a node opens it (`focusNodes` off)
- Dragging nodes off
- An "expand" button in the top right corner opens the global graph
- No zooming: the mouse wheel scrolls the page
- Lens picked by device (`follow` with a mouse, `fixed` on touch)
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
- A click highlights a node, dimming the nodes not connected to it, and a second click opens it (`focusNodes`); taps on
  a touch screen do the same
- Zooms with the mouse wheel, a trackpad pinch or two fingers, from 25% to 400%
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
    graph.lensMode(); // "focus" (follows the mouse: lensMode "follow") or "scroll" (lensMode "fixed", touch screens)
    // Clear the highlight; on touch screens, also ease back to the graph's centre.
    graph.unfocus();
    // Highlight a node, and simulate it, as a click (or tap) selecting it does; on touch screens, also bring it to the
    // centre as a tap does. The next press or touch lets go of it, and goes on as it would with the node clicked.
    // focus(null) clears it as unfocus() does.
    graph.focus("intro/hi");
    // Always show a node's label, however small the lens draws the node, except while another node's neighbourhood
    // is highlighted and this node isn't in it.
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
highlight the current page by itself (`homeButton` and `focusCurrentOnOpen` are ignored): the director decides that.
It always focuses nodes, whatever `focusNodes` says, since the director follows the node a click selects.

## Development

To build locally:

```bash
npm install
npm run build
```

The built `dist/` folder is committed so Quartz can use it as-is when installing the plugin from git, without
installing dependencies or building. Run `npm run build` and commit `dist/` along with any source change; CI fails if
they are out of sync.

## License

MIT
