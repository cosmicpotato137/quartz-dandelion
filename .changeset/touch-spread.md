---
"@quartz-community/graph": minor
---

- **Busy nodes spread out on touch screens.** With the `scroll` lens, a highlighted node's neighbours are spread round it, in the order they already sit, with at least `lensSpread` pixels (44 by default) between them. As many as fit go on one ring, clear of the magnified node and inside the part of the lens that still draws them in full; the rest go on rings further out, out of sight until you scroll towards them, and just as far apart wherever you scroll to. Following a link, or tapping a neighbour, no longer means picking one out of a pile. Set `lensSpread: 0` for the old behaviour.
- **No more moving nodes with a finger.** A finger or pen never moves a node, with either lens, so `drag` is always off on touch screens; it only decides whether a mouse can move nodes under the `focus` lens.
