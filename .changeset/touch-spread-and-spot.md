---
"@quartz-community/graph": minor
---

- **Busy nodes spread out on touch screens.** With the `scroll` lens, a hovered node's neighbours are spread evenly round it, in the order they already sit, at least `lensSpread` pixels (44 by default) apart: in one ring, or two staggered rings when one would crowd them, clear of the magnified node and inside the part of the lens that still draws them in full. Following a link, or tapping a neighbour, no longer means picking one out of a pile. Set `lensSpread: 0` for the old behaviour.
- **A light marks the centre.** The `scroll` lens draws a soft light at the centre (`lensSpot`, radius 32 by default), where it hovers like a resting mouse. It breathes until the graph is first touched and brightens while a finger is down. Its colour is the hover colour, or `--graph-lens-spot`.
- **No more dragging nodes with a finger.** A finger never drags a node, with either lens, and `drag: false` now also stops the `scroll` lens from being dragged (tapping still brings nodes in), as the option always said.
- A tapped node now stays in the lens until the next touch, instead of drifting off as the physics settles.
