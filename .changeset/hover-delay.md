---
"@quartz-community/graph": minor
---

- **A mouse waits on a node before highlighting it.** The new `display.hoverDelay` option (200ms by default) is how long the mouse has to stay on a node before its neighbourhood is highlighted, so sweeping the mouse across the graph no longer highlights every node it passes. Whatever was highlighted stays highlighted while the mouse waits on another node; leaving every node, or coming back to the highlighted one, takes effect at once. Presses, taps and the touch lens aren't delayed. Set it to 0 for the old instant hover.
