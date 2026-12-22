---
"@quartz-community/graph": minor
---

- **The hover highlight fades in and out.** Hovering a node no longer snaps its neighbourhood's highlight, the dimming of the rest of the graph and the labels on and off: they fade over the new `display.hoverFade` option (250ms by default), and moving straight from one node to another crossfades the two neighbourhoods, so sweeping the mouse across the graph doesn't flicker. Set it to 0 for the old instant switch.
- **What's in front changes at once; how it looks fades.** A newly hovered neighbourhood is drawn over the rest of the graph straight away, and one the mouse has left drops behind it straight away, so nodes never pop in front of or behind each other late in the fade. With the organic membrane, the way the highlight is drawn apart from the background (not melting into its neighbours, no halo) crossfades instead of snapping when the fade ends.
