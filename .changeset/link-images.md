---
"@quartz-community/graph": minor
---

Links with an image inside them now turn the node they point to into that image. A page linking `[![](cover.png)](Other Page)` or `[![logo](logo.svg)](https://example.com)` draws that page's or URL's node as the image, cropped to a circle in a ring of the node's colour, instead of a label under it. Image nodes are `display.imageSize` times the size of a plain node (2 by default). On by default; set `showLinkImages: false` on `localGraph` or `globalGraph` to turn it off. The emitter now also writes `static/graphLinkImages.json`. Images from other sites need CORS headers to be drawn, and a node whose image doesn't load keeps its usual look and label.
