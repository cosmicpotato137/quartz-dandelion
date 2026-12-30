---
"quartz-dandelion": major
---

- **Renamed options.** `focusCurrent` is now `focusCurrentOnOpen`, `display.lens` is now `display.lensMode` (`"follow"` for the old `"focus"`, `"fixed"` for the old `"scroll"`, `"auto"` as before), and `forces.hoverSettleFade` is now `forces.simulationStopTime`. `display.organic` and `display.organicStyle` are now one option, `display.graphStyle`: `"cells"`, `"goo"` or `"none"` (plain lines, the old `organic: false`). The old names are ignored.
- **`focusNodes` replaces `focusOnHover`.** On (the global graph's default), a click highlights a node and dims everything not linked to it, and a second click opens it. Off (the local graph's default), a click opens the node straight away. Graphs drawn through the scripting API always focus.
- **Removed options.** `removeTags`, `display.lensLinkPull`, `display.lensLinkPullRadius` (links near the lens or a highlighted node no longer shorten), `display.lensLabelRadius` (`textFadeThreshold` decides which labels show), `display.lensSpread` (and the ring spread on touch screens), `forces.hoverRestHold` and `forces.hoverFocusHold` (`stopAfter` stops a highlight's physics).
- **`display.lensSmoothing` is a percentage**, 0 to 95: 70 is the old 0.7.
- **New defaults.** `textFadeThreshold` 1 (was -1), `imageSize` 1 (was 2), `lensReach` 500 (was 1000), `lensInset` 25 (was 24), `lensTransition` 500 (was 400) and `stopAfter` 5 (was 10) on both graphs; on the global graph, `nodeSize` 1 (was 2), `lensPull` 0.85 (was 0.9), `lensSmoothing` 65 (was 0.8), `repelForce` 12 (was 20), `linkForce` 0.65 (was 0.4) and `linkDistance` 250 (was 150).
- **Every number option has a range**, and values outside it are clamped to it: see the README.
