---
"@quartz-community/graph": minor
---

Hovering now lets the graph come to rest and lets you travel down links:

- **The physics stops while you hover.** The rest of the graph eases to a stop after about two seconds and the hovered node's neighbourhood after about three (by default); after that the physics isn't stepped until the hover changes. Dragging a node treats every move as a fresh hover: its neighbours follow it, and the physics comes to rest on the same schedule once it is held still.
- **The hovered neighbourhood moves against the mouse.** As the mouse moves, the highlighted nodes move the same distance the other way, so a neighbour comes to meet a mouse heading for it. This works whether or not the physics has stopped.
- **The hover follows its links.** A hovered node stays hovered while the pointer is within `hoverLinkSlack` pixels of one of its highlighted links, not only while it is on the node. Reaching the neighbour at the other end hovers it instead, highlighting its own neighbourhood and running the physics again. Other nodes the pointer passes on the way don't take the hover.

New options control this: `display.hoverLinkSlack` (pixels, default 14) and `display.hoverShift` (default 1), and `forces.hoverRestHold` (ms, default 1000), `forces.hoverFocusHold` (ms, default 2000) and `forces.hoverSettleFade` (ms, default 1000).
