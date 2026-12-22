---
"@quartz-community/graph": minor
---

- **Dragging pulls linked nodes along.** A dragged node's neighbours still gather around it, but its links to the rest of the graph now stay springs instead of going slack, so nodes further out follow too. Before, dragging split the physics in two the way hovering does, so only direct neighbours moved.
- **The hover highlight is drawn on top.** The highlighted node, its links and its neighbours are now drawn as a separate layer above the rest of the graph, so background nodes no longer show through on top of them.
- **Links are one solid colour, with crisp edges.** Links no longer run from one node's colour to the other's. With the organic membrane, the highlight is its own membrane, so background links no longer melt into highlighted ones and bend them out of shape, and it has no halo. Dimmed nodes and links are faded towards the background colour instead of made see-through, so where they overlap nothing shows through.
