---
"@quartz-community/graph": minor
---

- **Labels only show with the mouse over the graph.** Node titles fade in as the mouse enters the canvas (or while a button or finger is down on it) and fade out when it leaves, over `lensTransition` ms. Before, a mouse approaching from outside enlarged nodes enough to label them. Touch-only screens, which can't hover, keep their labels.
- **Hovering near the edge keeps the neighbours in view.** With the `focus` lens, the hovered node's neighbours are held where the lens draws them at least their plain size, so hovering a node close to the edge swings them round to the open side instead of squeezing them against the rim, where they shrank and disappeared.
- **`hoverShift` pulls less when the mouse heads for the middle.** The highlighted nodes move against the mouse less while it moves towards the middle of the canvas than while it moves away. Near the middle the two are about the same; the difference grows towards the edges, where moving inwards no longer moves them at all, so they are never pushed out against the edge.
