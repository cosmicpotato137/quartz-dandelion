---
"@quartz-community/graph": minor
---

Add a scripting API, `window.quartzGraph.render(container, slug, director)`, so other plugins can draw a graph of their own and direct it: start with only some nodes and reveal the rest (fading in, each budding off a parent node), hear about hovers, keep nodes from opening, draw a node towards the mouse, pin labels on, and keep a small graph at its plain size instead of zooming in on it. `quartz-graph:ready` is dispatched on `document` once the API is ready. The local and global graphs are unchanged.
