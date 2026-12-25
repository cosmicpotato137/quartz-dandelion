---
"@quartz-community/graph": minor
---

- **A mouse waits on a node before highlighting it.** The new `display.hoverDelay` option (200ms by default) is how long the mouse has to stay on a node before its neighbourhood is highlighted, so sweeping the mouse across the graph no longer highlights every node it passes. Only nodes that aren't highlighted wait: moving onto one of the hovered node's highlighted neighbours hovers it at once. Whatever was highlighted stays highlighted while the mouse waits on another node, and leaving every node clears it at once. Presses, taps and the touch lens aren't delayed. Set it to 0 for the old instant hover.
