---
"@quartz-community/graph": minor
---

**`display.hoverEdgeBias` sets how hard `hoverShift` keeps highlighted nodes off the canvas edges.** 1 (the default) is the existing curve; 0 treats moving towards and away from the middle alike. Higher values stop moves towards the middle from shifting the group sooner (at 1/√bias of the way to the edge) and make moves away from it shift the group up to `bias` times as far near the edge, so a group that has drifted to an edge is pulled back in. 0 to 8.
