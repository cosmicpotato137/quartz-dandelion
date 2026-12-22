---
"@quartz-community/graph": minor
---

- **Labels only show with the mouse over the graph.** Node titles fade in as the mouse enters the canvas (or while a button or finger is down on it) and fade out when it leaves, over `lensTransition` ms. Before, a mouse approaching from outside enlarged nodes enough to label them. Touch-only screens, which can't hover, keep their labels.
- **Hovering near the edge keeps the neighbours in view.** With the `focus` lens, the hovered node's neighbours are held where the lens draws them at least their plain size, so hovering a node close to the edge swings them round to the open side instead of squeezing them against the rim, where they shrank and disappeared.
- **`hoverShift` only moves the hovered group inwards.** The highlighted nodes now move against the mouse only while it moves away from the middle of the graph, so moving back towards the middle no longer pushes them out against the edge.
