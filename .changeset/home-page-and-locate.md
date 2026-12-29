---
"@quartz-community/graph": minor
---

- **The home button goes to the home page.** New `homePage` option (a slug, `"index"` by default): the home button now highlights that page and brings it into view, zoomed back, instead of the current page. It does nothing while the home page isn't in the graph.
- **A locate button goes to the current page.** New `locateButton` option (on for the global graph, off for the local graph) adds a crosshair button that highlights the current page and centres the view on it, keeping the zoom as it is.
- **`hoverDelay` applies to every node.** Moving the mouse onto one of the hovered node's highlighted neighbours now waits `hoverDelay` too, as moving onto any other node does; the old highlight stays meanwhile.
