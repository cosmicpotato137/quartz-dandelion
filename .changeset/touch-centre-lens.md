---
"@quartz-community/graph": minor
---

- **Touch screens get the desktop lens, held at the centre.** The `scroll` lens (the default on touch screens) now behaves as if the mouse were resting in the middle of the canvas: the graph is fitted and magnified exactly as the `focus` lens shows it there, instead of the old larger-than-the-canvas layout under a `tanh` lens. Dragging moves the graph underneath the lens, with momentum, so nodes slide in and out of it, and stops once the graph's edge reaches the centre. Nodes dragged past the inset keep shrinking out of sight rather than piling up on the rim.
- **The centre hovers.** From the first touch on, whatever node the graph brings under the centre is highlighted, pinned and gathers its neighbours, as under a resting mouse, and dragging along a highlighted link hands the hover on to the neighbour at its end. With `hover: false` that only happens while a finger is down.
- **Tap to bring a node in, tap again to open it.** Tapping a node eases it into the lens and hovers it; tapping empty space brings that spot in; tapping the node already in the lens opens its page. The view no longer starts on the current page, but on the middle of the graph, like the desktop lens.
