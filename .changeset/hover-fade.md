---
"@quartz-community/graph": minor
---

- **The hover highlight fades in and out.** Hovering a node no longer snaps its neighbourhood's highlight, the dimming of the rest of the graph and the labels on and off: they fade over the new `display.hoverFade` option (250ms by default), and moving straight from one node to another crossfades the two neighbourhoods, so sweeping the mouse across the graph doesn't flicker. Set it to 0 for the old instant switch.
