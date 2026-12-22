---
"@quartz-community/graph": minor
---

- **Hiding tags removes them entirely.** That covers tag pages that exist as content, links to them from page text, and the tag index, not just the links from a page's tags. The page you're on is always kept.
- **Crossing the graph's edge now blends.** The pull outside and the lens inside crossfade over the new `lensTransition` option (400ms by default) instead of snapping, and nodes grow steadily through the change.
- **`lensLabelRadius` is now a hard limit.** Labels fade out before their node reaches it, text crossing it is cut off, and it applies while hovering and with the mouse away too.
- **Hover sticks to the node you're on.** A hovered node keeps the hover until the pointer leaves it, even if another node moves underneath.
