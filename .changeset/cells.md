---
"@quartz-community/graph": minor
---

- **Cells.** The organic membrane is now divided into polygonal cells, like bubbles packed into goo: each node's blob is a light cell a little bigger than the node, and neighbouring cells meet along straight walls, so packed nodes form five- and six-sided cells while the goo keeps its smooth outline. New `display` options: `organicStyle` (`"cells"`, or `"goo"` for the smooth membrane without cells) and `cellSize` (how far a cell reaches past its node, 10 pixels by default). Cells cost two cheap depth-tested passes over the nodes per frame on top of the membrane.
