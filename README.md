<p align="center">
  <img src="assets/dandelion.svg" alt="Dandelion" width="120">
</p>

# Quartz Dandelion

An organic graph view for [Quartz](https://quartz.jzhao.xyz/). Forked from [Quartz Community Graph](https://github.com/quartz-community/graph).

[See it live](https://portfolio.cilantro.cc)

[Download the obsidian plugin](https://github.com/cosmicpotato137/obsidian-dandelion)

## Features

- **Local & Global Views** - See connections to the current page or explore the entire graph.
- **Interactive Exploration** - Clicking nodes highlights their neighbors, making the graph easy to traverse.
- **Responsive Navigation** - No more click and drag! Moving the mouse pans and zooms automatically.
- **Smooth Animations** - D3 force simulation, drawn by a single WebGL2 canvas.
- **External Links** - All links appear on the graph, not just internal ones.
- **Useful Buttons** - Home and Locate buttons that center tha graph on the homepage or the current page, and Back and Forward buttons that step through the nodes highlighted before.
- **Keyboard Shortcuts** - `Ctrl/Cmd + G` toggles the global graph.

## Installation

```bash
npx quartz plugin add github:cosmicpotato137/quartz-dandelion
```

The graph needs Quartz's `ContentIndex` emitter, and a browser with WebGL2.

## Usage

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
    enabled: true
    layout:
      position: right
      priority: 10
```

| Where                         | What                                                                                                                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local graph                   | The pages round the current page, in the sidebar.                                                                                                                                 |
| Expand button, `Ctrl/Cmd + G` | The global graph, in a square modal. It opens on the current page, highlighted. Click outside or press Escape to close it.                                                        |
| Home button (a house)         | Highlights the home page and brings it into view, zoomed as at first.                                                                                                             |
| Locate button (a crosshair)   | Highlights the current page and brings it into view.                                                                                                                              |
| Back and forward (arrows)     | Highlight the nodes highlighted before, one at a time in the order they were highlighted, and bring each into view. With nothing highlighted, back highlights the last one again. |
| Tag button                    | Shows or hides tags in every graph.                                                                                                                                               |

Every graph navigates by clicks. On the global graph, the first click on a node (or its label)
highlights it and its neighbours and dims the rest, and a second click opens it; on the local
graph a click opens it straight away (`focusNodes`). External links open in a new tab. On a touch
screen the lens stays in the middle and you drag the graph under it; a tap does what a click does.

A link with an image inside it draws the node it points to as that image:

```markdown
[![](covers/book.png)](Reading List)
[![[logo.png]]](https://example.com)
```

## Configuration

The local and global graphs are set separately, under `localGraph` and `globalGraph`. An option
written `display.x` or `forces.x` goes in that graph's `display` or `forces` group. A default
written `1` (global `-1`) differs between the two graphs, and a number outside its range is
clamped to it.

```yaml title="quartz.config.yaml"
plugins:
  - source: github:cosmicpotato137/quartz-dandelion
    enabled: true
    options:
      localGraph:
        depth: 1
        display:
          arrows: true
          graphStyle: goo
      globalGraph:
        forces:
          repelForce: 15
          linkDistance: 300
```

### Content

Which pages, tags and links appear in the graph.

| Option              | Default           | Range      | Description                                                                                  |
| ------------------- | ----------------- | ---------- | -------------------------------------------------------------------------------------------- |
| `depth`             | `1` (global `-1`) | -1 or more | How many links from the current page to show. -1 shows every page.                           |
| `showTags`          | `true`            |            | Show tags as nodes. On a tag page, the tag is always shown.                                  |
| `tagToggle`         | `true`            |            | Show a button that hides and shows tags.                                                     |
| `showExternalLinks` | `true`            |            | Show external (http/https) links as hollow diamond nodes.                                    |
| `showLinkImages`    | `true`            |            | Draw a node as an image when a link to it wraps an image. Images from other sites need CORS. |

### Navigation

Dragging, zooming and the buttons on the graph.

| Option               | Default                 | Range       | Description                                                                                                                                                                               |
| -------------------- | ----------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `drag`               | `false` (global `true`) |             | Click and drag nodes to move them with a mouse; a dragged node's neighbours follow it and the rest of the graph stays put. Always off on touch screens, where dragging scrolls the graph. |
| `zoom`               | `false` (global `true`) |             | Zoom with the mouse wheel, a trackpad pinch or two fingers. Off, the wheel scrolls the page.                                                                                              |
| `maxZoomIn`          | `400`                   | 100 to 1600 | With `zoom`, how far the graph zooms in, as a percentage of its first size.                                                                                                               |
| `maxZoomOut`         | `25`                    | 1 to 100    | With `zoom`, how far the graph zooms out, as a percentage of its first size.                                                                                                              |
| `homeButton`         | `false` (global `true`) |             | Show the home button.                                                                                                                                                                     |
| `homePage`           | `"index"`               |             | The slug of the page the home button goes to. A leading `/` and a `.md` ending are ignored.                                                                                               |
| `locateButton`       | `false` (global `true`) |             | Show the locate button.                                                                                                                                                                   |
| `historyButtons`     | `false` (global `true`) |             | Show the back and forward buttons, which step through the nodes highlighted before.                                                                                                       |
| `focusCurrentOnOpen` | `false` (global `true`) |             | Highlight the current page when the graph opens, and centre the view on it.                                                                                                               |

### Highlighting

What a click on a node does, and how the highlight fades.

| Option              | Default                 | Range        | Description                                                                                                                           |
| ------------------- | ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `focusNodes`        | `false` (global `true`) |              | On, a click highlights a node and its neighbours and dims the rest, and a second click opens it. Off, a click opens it straight away. |
| `display.hoverFade` | `250` (global `1000`)   | 0 to 2000 ms | How long the highlight takes to fade in and out. 0 switches at once.                                                                  |

### Appearance

The canvas, labels, and the size of nodes and links.

| Option                      | Default                                                     | Range                | Description                                                                                                  |
| --------------------------- | ----------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------ |
| `width`                     | the sidebar's width, up to 24rem (global `min(80vw, 80vh)`) | pixels or CSS length | Canvas width.                                                                                                |
| `height`                    | the same as the width                                       | pixels or CSS length | Canvas height.                                                                                               |
| `scale`                     | `1`                                                         | 0.1 to 3             | How spread out the graph is before the lens: above 1 spreads it out, below 1 packs it in.                    |
| `fontSize`                  | `1`                                                         | 0.2 to 2             | Label size, as a multiple of 15px.                                                                           |
| `display.labelWidth`        | `10`                                                        | 0 to 40 ems          | Labels wider than this wrap onto more lines. 0 keeps every label on one line.                                |
| `display.labelBackground`   | `0.6`                                                       | 0 to 1               | Opacity of a box in the background colour behind each label. 0 turns it off.                                 |
| `display.textFadeThreshold` | `1`                                                         | -3 to 3              | How much a node has to be magnified, as a power of 2, before its label shows. Lower values show more labels. |
| `display.nodeSize`          | `1`                                                         | 0.1 to 5             | Node size multiplier.                                                                                        |
| `display.linkThickness`     | `3` (global `5`)                                            | 0.1 to 10            | Link thickness multiplier.                                                                                   |
| `display.imageSize`         | `1`                                                         | 0.5 to 5             | How much bigger a node drawn as an image is than a plain node with the same links.                           |
| `display.arrows`            | `false`                                                     |                      | Draw arrowheads showing which way each link points.                                                          |

### Organic

The soft, cell-like membrane that joins nodes and links. Browsers that can't render to half-float
textures draw plain lines.

| Option                 | Default   | Range                        | Description                                                                                                                               |
| ---------------------- | --------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `display.graphStyle`   | `"cells"` | `"cells"`, `"goo"`, `"none"` | Cells: nodes and links melt into one membrane, with walls between neighbouring cells. Goo: the membrane without cells. None: plain lines. |
| `display.cellSize`     | `10`      | 0 to 60 px                   | Cells only: how far each node's cell reaches past it.                                                                                     |
| `display.organicBlend` | `1`       | 0.2 to 4                     | How close shapes have to be before they merge. Lower it if a dense graph looks spongy.                                                    |
| `display.organicGlow`  | `0.25`    | 0 to 1                       | Strength of the soft glow round the membrane. 0 turns it off.                                                                             |

### Lens

The fisheye lens over the part of the graph you point at, and panning round big graphs.

| Option                      | Default               | Range                           | Description                                                                                                                                                    |
| --------------------------- | --------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `display.lensMode`          | `"auto"`              | `"auto"`, `"follow"`, `"fixed"` | `"follow"` magnifies wherever the mouse is. `"fixed"` keeps the lens in the middle and you drag the graph under it. `"auto"` picks `"fixed"` on touch screens. |
| `display.lensMagnification` | `3` (global `4`)      | 1 to 16                         | How much bigger nodes are at the lens centre. 1 turns the lens off.                                                                                            |
| `display.lensReach`         | `500`                 | 0 to 1000 px                    | `"follow"` only: how far outside the graph the mouse starts pulling nodes towards it. 0 turns pulling off.                                                     |
| `display.lensPull`          | `0.4` (global `0.85`) | 0 to 0.9                        | `"follow"` only: how strongly nodes are pulled towards a mouse just outside the graph.                                                                         |
| `display.lensInset`         | `25`                  | 0 to 100 px                     | Space kept clear between the graph and the edges of the canvas.                                                                                                |
| `display.lensHideScale`     | `0.9` (global `0.95`) | 0 to 1                          | Nodes the lens shrinks below this fraction of their plain size fade out. 0 never hides them.                                                                   |
| `display.lensSmoothing`     | `70` (global `65`)    | 0 to 95 %                       | How gently the lens follows the mouse. 0 keeps up instantly.                                                                                                   |
| `display.lensTransition`    | `500`                 | 0 to 2000 ms                    | `"follow"` only: how long the lens and the labels take to fade in as the mouse moves onto the graph, and out as it leaves.                                     |
| `display.scrollSpeed`       | `2`                   | 0.1 to 10                       | `"fixed"` only: how far the graph moves for each pixel a finger drags it. 1 keeps it under the finger.                                                         |
| `display.nodeSpacing`       | `40` (global `60`)    | 0 to 200 px                     | The least room each node gets. A graph too big to fit at this spacing extends past the canvas, and only the part in view is simulated. 0 always fits it.       |
| `display.lensEdgePan`       | `60`                  | 0 to 200 px                     | `"follow"` only, when the graph extends past the canvas: how close to an edge the mouse has to come to pan the view that way. 0 turns it off.                  |

### Forces

How the graph arranges itself, and when it stops moving.

| Option                      | Default               | Range         | Description                                                                                                                                          |
| --------------------------- | --------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `forces.centreForce`        | `0.52`                | 0 to 1        | Pulls every node towards the middle.                                                                                                                 |
| `forces.repelForce`         | `10` (global `12`)    | 0 to 20       | Pushes nodes apart.                                                                                                                                  |
| `forces.linkForce`          | `0.5` (global `0.65`) | 0 to 1        | Pulls linked nodes together.                                                                                                                         |
| `forces.linkDistance`       | `30` (global `250`)   | 30 to 500     | The length links settle at.                                                                                                                          |
| `forces.simulationStopTime` | `1000`                | 0 to 10000 ms | How long the graph takes to slow to a stop once `stopAfter` or `stopEnergy` stops it. 0 stops it at once.                                            |
| `forces.stopAfter`          | `5`                   | 0 to 60 s     | Stop all movement this long after the graph was last disturbed (loaded, highlighted, dragged). 0 never stops it this way.                            |
| `forces.stopEnergy`         | `0.001`               | 0 to 100 %    | Stop all movement once it has calmed to this percentage of its peak energy. Above 0.001 the first layout may stop before it settles. 0 turns it off. |

## Colours

The graph takes its colours from the Quartz theme:

| Variable      | Used for                                                     |
| ------------- | ------------------------------------------------------------ |
| `--secondary` | the current page, external links                             |
| `--tertiary`  | visited pages, and tags whose tag page has been visited      |
| `--gray`      | other pages and tags, highlighted links                      |
| `--lightgray` | links, the membrane's cells                                  |
| `--dark`      | label text                                                   |
| `--light`     | the background: hollow nodes, dimming, the box behind labels |

## Scripting API

Other plugins can draw and direct a graph of their own with this plugin's renderer, as
[quartz-graph-intro](https://github.com/cosmicpotato137/quartz-graph-intro) does for an intro
page. `window.quartzGraph` is ready once `document` has dispatched `quartz-graph:ready`.

```ts
// `container` has a fixed size and the graph options (as for `localGraph`) in `data-cfg`.
const cleanup = await window.quartzGraph.render(container, "intro/hi", {
  baseConfig: "global", // start from the site's global (or "local") graph settings
  initial: ["intro/hi"], // nodes shown at first; leave out to show every node
  canOpen: (id) => id !== "intro/hi", // whether clicking a node opens it
  onHover: (id) => {}, // the highlighted node changed (null: none)
  attach: (graph) => {
    graph.reveal(["about", "notes"], "intro/hi"); // fade nodes in, budding off a parent
    graph.focus("intro/hi"); // highlight a node, as a click does
  },
});
```

| `render` option | What it does                                                                           |
| --------------- | -------------------------------------------------------------------------------------- |
| `revealFade`    | Milliseconds a revealed node takes to fade in.                                         |
| `stableFit`     | Keep a canvas-sized box round the origin in view, so a small graph isn't zoomed in on. |
| `spacing`       | Lay nodes out this many times as far apart as the settings say.                        |
| `zoom`          | Whether it can be zoomed from the start (if its `zoom` option allows).                 |

| `graph` method                                                                   | What it does                                                                          |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `reveal(ids, parents, { fade, pop, centre, whenSeen })`                          | Fade nodes in off their parents; resolves once they are in.                           |
| `focus(id)`, `unfocus()`                                                         | Highlight a node as a click does, or clear the highlight.                             |
| `follow(id, speed, box)`                                                         | Draw a node towards the mouse, kept inside a box at the centre; `follow(null)` stops. |
| `lensOutside({ box, pull })`, `lensOutside(false)`                               | Have the lens act as if the mouse were outside the canvas, or as usual again.         |
| `magnify(m, ms)`                                                                 | Magnify by `m` in place of `lensMagnification`; `magnify(null)` goes back.            |
| `pinLabel(id, on)`                                                               | Always show a node's label.                                                           |
| `spacing(s)`, `setStableFit(on)`, `allowZoom(on)`                                | Change the layout spacing, the fit and zooming as it runs.                            |
| `nodes()`, `links()`, `positions()`, `hovered()`, `isRevealed(id)`, `lensMode()` | Read the graph.                                                                       |

A directed graph always focuses nodes and ignores `homeButton` and `focusCurrentOnOpen`: the
director decides what is highlighted. The caller owns the container: the graph doesn't redraw it on
navigation or a resize.

## Development

```bash
npm install
npm run build
```

The built `dist/` folder is committed so Quartz can use it as-is when installing the plugin from
git. Run `npm run build` and commit `dist/` along with any source change; CI fails if they are out
of sync.
