// @ts-nocheck
import {
  removeAllChildren,
  getBasePath,
  getFullSlugFromUrl,
  simplifySlug,
  resolveBasePath,
} from "@quartz-community/utils";
import { parseRgb } from "./color";
import { buildImageAtlas, imageCellSize, loadImage } from "./images";
import { buildLabelAtlas } from "./labels";
import {
  buildGraphModel,
  createSimulation,
  pulledLinkDistance,
  ringSlots,
  settleFactor,
  spreadRadii,
} from "./layout";
import { clamp, lerp, smoothstep } from "./math";
import {
  defaultDisplayOptions,
  defaultForceOptions,
  repelStrength,
  sliderToStrength,
} from "./obsidian";
import {
  clampCentre,
  distanceOutside,
  focusKeepFraction,
  keepBox,
  lensStrength,
  project,
  unproject,
} from "./lens";
import { createRenderer } from "./renderer";
import {
  SHAPE_DIAMOND,
  SHAPE_DISC,
  applyHover,
  approach,
  buildScene,
  createScene,
  hitTest,
  hoverTarget,
  labelScale,
  layoutNodeScale,
  projectNodes,
  pullWeights,
  stepHighlight,
} from "./scene";

// The graph runs in two stages each frame. Compute: the graph model (layout.ts), a d3-force physics
// step, then fit + lens placement (lens.ts) and flat instance buffers in screen pixels (scene.ts).
// Render: one WebGL2 canvas (renderer.ts). D3 is only used for the physics.

(function () {
  // Limits on how far the layout is scaled to fit the canvas (Obsidian's zoom range).
  var MIN_ZOOM = 1 / 128;
  var MAX_ZOOM = 8;
  // Link pull: rest lengths are only updated once one moves by this fraction of the link distance,
  // and each update warms the simulation to at least this alpha so the springs can follow.
  var PULL_TOLERANCE = 0.01;
  var PULL_ALPHA = 0.1;
  // Hover pulls the hovered node's links in this much harder than merely passing close to a node.
  var HOVER_PULL_FACTOR = 1.8;
  // While a node is hovered, its neighbours are kept where the focus lens draws them at least this
  // many times their plain size, so none is squeezed against the edge and hidden.
  var KEEP_SCALE = 1;
  // Pixels (in layout space) a kept neighbour may stray before the frozen physics is woken to
  // bring it back.
  var KEEP_TOLERANCE = 0.5;
  // Pixels (in layout space) a dragged node must move in a frame to wake the physics again.
  var DRAG_WAKE_PIXELS = 0.5;
  // Width of the ring round a node drawn as an image, as a fraction of its radius.
  var IMAGE_RING = 0.12;

  function numberOr(value, fallback) {
    return typeof value === "number" && isFinite(value) ? value : fallback;
  }

  function getSlugFromUrl() {
    var slug = getFullSlugFromUrl();
    var base = getBasePath();
    if (base && slug.startsWith(base.replace(/^\//, ""))) {
      slug = slug.slice(base.replace(/^\//, "").length);
      if (slug.startsWith("/")) slug = slug.slice(1);
    }
    return slug;
  }

  function loadScript(src) {
    var existing = document.querySelector('script[src="' + src + '"]');
    if (existing) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.crossOrigin = "anonymous";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // Replaces a graph with a short centred message, when it can't be drawn.
  function showMessage(graph, text) {
    graph.textContent = text;
    graph.style.display = "flex";
    graph.style.alignItems = "center";
    graph.style.justifyContent = "center";
    graph.style.color = "var(--gray)";
    graph.style.fontSize = "0.9rem";
  }

  loadScript("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js")
    .then(function () {
      initGraph();
    })
    .catch(function (err) {
      console.error("[Graph] Failed to load libraries:", err);
      var containers = document.querySelectorAll(".graph-container");
      for (var i = 0; i < containers.length; i++) {
        showMessage(containers[i], "Graph could not load. Check your network connection.");
      }
    });

  function initGraph() {
    var d3 = window.d3;

    if (!d3) {
      console.error("[Graph] Libraries not loaded");
      return;
    }

    var localStorageKey = "graph-visited";

    // The "hide tags" toggle is shared by every graph on the site and remembered between visits.
    var hideTagsStorageKey = "graph-hide-tags";
    var hideTagsState = false;
    try {
      hideTagsState = localStorage.getItem(hideTagsStorageKey) === "true";
    } catch (err) {
      // Storage can be unavailable (e.g. private mode): the toggle then lasts until the next load.
    }

    function setHideTags(hide) {
      hideTagsState = hide;
      try {
        localStorage.setItem(hideTagsStorageKey, hide ? "true" : "false");
      } catch (err) {
        // See above.
      }
    }

    // Recompute every graph on the page, e.g. after the tag toggle changes what they contain.
    function rerenderAll() {
      renderLocal();
      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }

    var tagIconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>' +
      '<line x1="7" y1="7" x2="7.01" y2="7"/>' +
      '<line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>';

    function addTagToggle(graph, hidden) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "graph-tags-toggle";
      button.innerHTML = tagIconSvg;
      button.setAttribute("aria-pressed", hidden ? "true" : "false");
      // A toggle button keeps one label; aria-pressed says whether tags are currently hidden.
      button.setAttribute("aria-label", "Hide tags");
      button.title = hidden ? "Show tags" : "Hide tags";
      button.addEventListener("click", function () {
        setHideTags(!hideTagsState);
        rerenderAll();
      });
      graph.appendChild(button);
    }

    // Written by the GraphExternalLinks emitter. Fetched once, and only if a graph shows them.
    var externalLinksData = null;
    function getExternalLinks() {
      if (!externalLinksData) {
        externalLinksData = fetch(resolveBasePath("static/graphExternalLinks.json"))
          .then(function (res) {
            return res.ok ? res.json() : {};
          })
          .catch(function (err) {
            console.warn("[Graph] Could not load external links:", err);
            return {};
          });
      }
      return externalLinksData;
    }

    // Written by the GraphExternalLinks emitter: the image to draw as each node that a link with
    // an image inside points to. Fetched once, and only if a graph shows them.
    var linkImagesData = null;
    function getLinkImages() {
      if (!linkImagesData) {
        linkImagesData = fetch(resolveBasePath("static/graphLinkImages.json"))
          .then(function (res) {
            return res.ok ? res.json() : {};
          })
          .catch(function (err) {
            console.warn("[Graph] Could not load link images:", err);
            return {};
          });
      }
      return linkImagesData;
    }

    // Link images are http(s) URLs, or paths from the site root.
    function imageUrl(src) {
      return /^https?:\/\//i.test(src) ? src : resolveBasePath(src);
    }

    function getVisited() {
      return new Set(JSON.parse(localStorage.getItem(localStorageKey) || "[]"));
    }

    function addToVisited(slug) {
      var visited = getVisited();
      visited.add(slug);
      localStorage.setItem(localStorageKey, JSON.stringify(Array.from(visited)));
    }

    // Resolves CSS color values containing calc()/var() into rgb() strings.
    // Uses a temp DOM element so the browser's CSS engine evaluates the expression.
    function resolveColor(value, fallback) {
      if (!value) return fallback;
      var el = document.createElement("div");
      el.style.color = value;
      el.style.position = "absolute";
      el.style.visibility = "hidden";
      document.body.appendChild(el);
      var resolved = getComputedStyle(el).color;
      el.remove();
      return resolved || fallback;
    }

    // Labels are rasterised once, so wait (briefly) for the body font rather than baking in a fallback.
    function waitForFont(font) {
      if (!document.fonts || !document.fonts.load) return Promise.resolve();
      return Promise.race([
        document.fonts.load(font).catch(function () {}),
        new Promise(function (resolve) {
          setTimeout(resolve, 1500);
        }),
      ]);
    }

    async function renderGraph(graph, fullSlug, renderGeneration) {
      var slug = simplifySlug(fullSlug);
      if (slug === "") slug = "index";
      var visited = getVisited();
      removeAllChildren(graph);

      function isStale() {
        return renderGeneration !== undefined && renderGeneration !== currentRenderGeneration;
      }
      if (isStale()) return function () {};

      var config = JSON.parse(graph.dataset["cfg"] || "{}");
      var display = config.display || {};
      var forces = config.forces || {};
      // Drag nodes with the focus lens, or the whole graph with the scroll lens. A finger never
      // drags a node.
      var enableDrag = config.drag;
      // Hover effects (highlight, pinning, regrouped physics, link pull, shift against the mouse).
      // Off, only a press or drag highlights a node's neighbourhood, and only while it is held.
      var enableHover = config.hover !== false;
      var scale = numberOr(config.scale, 1);
      var fontSize = numberOr(config.fontSize, 0.6);
      var focusOnHover = !!config.focusOnHover;

      // Display and force settings, falling back to the defaults for missing or mistyped values.
      function displayNumber(name, min = -Infinity, max = Infinity) {
        return clamp(numberOr(display[name], defaultDisplayOptions[name]), min, max);
      }
      function displayBool(name) {
        return typeof display[name] === "boolean" ? display[name] : defaultDisplayOptions[name];
      }
      function forceNumber(name) {
        return numberOr(forces[name], defaultForceOptions[name]);
      }

      var sceneOptions = {
        organic: displayBool("organic"),
        organicStyle:
          display.organicStyle === "goo" || display.organicStyle === "cells"
            ? display.organicStyle
            : defaultDisplayOptions.organicStyle,
        cellSize: displayNumber("cellSize", 0, 60),
        organicBlend: displayNumber("organicBlend", 0.05, 10),
        organicGlow: displayNumber("organicGlow", 0, 1),
        linkThickness: displayNumber("linkThickness", 0),
        arrows: displayBool("arrows"),
        textFadeThreshold: displayNumber("textFadeThreshold"),
        focusOnHover: focusOnHover,
      };

      // Labels are rasterised with the body font, so start loading it alongside the data.
      var styles = getComputedStyle(document.documentElement);
      var bodyFont = styles.getPropertyValue("--bodyFont").trim() || "sans-serif";
      var fontPx = fontSize * 15;
      var fontReady = waitForFont(fontPx + "px " + bodyFont);
      var externalReady =
        config.showExternalLinks !== false ? getExternalLinks() : Promise.resolve({});
      var linkImagesReady = config.showLinkImages !== false ? getLinkImages() : Promise.resolve({});

      // --- 1. Compute: the graph model, then the physics that positions it. ---

      var data;
      try {
        var dataRaw = await fetchData;
        data = new Map();
        for (var key in dataRaw) {
          data.set(simplifySlug(key), dataRaw[key]);
        }
      } catch (err) {
        console.error("[Graph] Error loading data:", err);
        return function () {};
      }

      var canToggleTags = !!config.showTags && config.tagToggle !== false;
      var hideTags = canToggleTags && hideTagsState;

      var externalRaw = (await externalReady) || {};
      var linkImagesRaw = (await linkImagesReady) || {};
      if (isStale()) return function () {};

      var model = buildGraphModel({
        data: data,
        externalLinks: externalRaw,
        slug: slug,
        depth: config.depth,
        showTags: !!config.showTags,
        // Hidden tags are gone entirely: tag pages and links to them too, not just tag links.
        hideTags: hideTags,
        removeTags: config.removeTags || [],
        nodeSize: displayNumber("nodeSize", 0),
        linkImages: linkImagesRaw,
        imageSize: displayNumber("imageSize", 0.5, 5),
      });
      var nodes = model.nodes;

      var baseLinkDistance = Math.max(0, forceNumber("linkDistance"));
      var simulation = createSimulation(d3, model, {
        centreStrength: sliderToStrength(forceNumber("centreForce")),
        chargeStrength: repelStrength(forceNumber("repelForce")),
        linkStrength: sliderToStrength(forceNumber("linkForce")),
        linkDistance: baseLinkDistance,
      });
      var linkSpring = simulation.force("link");
      // Ticks are driven from the animation loop below, so layout and drawing share one frame.
      simulation.stop();

      // --- 2. Render: everything is drawn into a single WebGL2 canvas. ---

      function themeColor(name, fallback) {
        return parseRgb(resolveColor(styles.getPropertyValue(name).trim(), fallback));
      }
      var secondary = themeColor("--secondary", "#c792ea");
      var tertiary = themeColor("--tertiary", "#82aaff");
      var palette = {
        gray: themeColor("--gray", "#6c6c6c"),
        lightgray: themeColor("--lightgray", "#d4d4d4"),
        dark: themeColor("--dark", "#1a1a1a"),
        light: themeColor("--light", "#f5f5f5"),
      };
      await fontReady;
      if (isStale()) {
        simulation.stop();
        return function () {};
      }

      var width = graph.offsetWidth;
      // The size comes from the stylesheet or the width/height options; 250px only if the box has none.
      var height = graph.offsetHeight || 250;
      var dpr = window.devicePixelRatio || 1;

      var canvas = document.createElement("canvas");
      canvas.style.display = "block";
      canvas.style.touchAction = "none";
      graph.appendChild(canvas);

      var renderer = null;
      try {
        renderer = createRenderer(
          canvas,
          width,
          height,
          dpr,
          sceneOptions.organic ? sceneOptions.organicStyle : null,
        );
      } catch (err) {
        console.error("[Graph] Could not set up WebGL2:", err);
      }
      if (!renderer) {
        simulation.stop();
        canvas.remove();
        showMessage(graph, "The graph needs WebGL2, which this browser doesn't support.");
        return function () {};
      }
      sceneOptions.organic = sceneOptions.organic && renderer.organicSupported;
      if (canToggleTags) addTagToggle(graph, hideTags);

      var lensMode =
        display.lens === "focus" || display.lens === "scroll"
          ? display.lens
          : window.matchMedia && window.matchMedia("(pointer: coarse)").matches
            ? "scroll"
            : "focus";
      var magnification = displayNumber("lensMagnification", 1, 16);
      var lensReach = displayNumber("lensReach", 0);
      var lensPull = displayNumber("lensPull", 0, 0.9);
      // The pull with the mouse right on the canvas edge, where it hands over to the lens.
      var edgePull = lensReach > 0 ? 1 - lensPull : 1;
      // Milliseconds the lens takes to blend between the pull outside and the lens inside.
      var lensTransition = displayNumber("lensTransition", 0);
      // Scroll lens: the least on-screen gap between the neighbours spread round the node in the
      // lens (0 leaves them to the physics), and the radius of the light marking the centre.
      var lensSpread = displayNumber("lensSpread", 0, 200);
      var lensSpot = displayNumber("lensSpot", 0, 200);
      // Scroll lens: a soft light shows where the centre is, the mouse that never moves. It sits
      // under the canvas, which is transparent, so nodes passing through it are drawn over it.
      var spot = null;
      if (lensMode === "scroll" && lensSpot > 0) {
        spot = document.createElement("div");
        spot.className = "graph-lens-spot";
        spot.setAttribute("aria-hidden", "true");
        spot.style.width = 2 * lensSpot + "px";
        spot.style.height = 2 * lensSpot + "px";
        spot.style.left = canvas.offsetLeft + width / 2 + "px";
        spot.style.top = canvas.offsetTop + height / 2 + "px";
        // Positioned, so it is stacked over the spot that comes before it.
        canvas.style.position = "relative";
        graph.insertBefore(spot, canvas);
      }
      // Hovering: the hover is kept while the mouse stays this close to a highlighted link, so it
      // can travel down the link to a neighbour, and the highlighted nodes move against the mouse
      // by `hoverShift` of the distance it moves across the graph.
      var hoverLinkSlack = displayNumber("hoverLinkSlack", 0);
      var hoverShift = displayNumber("hoverShift", 0, 4);
      // Milliseconds the hover highlight (and the dimming and labels that go with it) takes to fade
      // in or out; 0 switches at once.
      var hoverFade = displayNumber("hoverFade", 0);
      // While a node is hovered, the rest of the graph moves for `restHold` ms and the hovered
      // node's neighbourhood for `focusHold` ms, then each eases to a stop over `settleFade` ms.
      var restHold = Math.max(0, forceNumber("hoverRestHold"));
      var focusHold = Math.max(0, forceNumber("hoverFocusHold"));
      var settleFade = Math.max(0, forceNumber("hoverSettleFade"));
      var linkPull = displayNumber("lensLinkPull", 0, 0.9);
      var linkPullRadius = displayNumber("lensLinkPullRadius", 0);
      var hoverLinkPull = Math.min(0.9, linkPull * HOVER_PULL_FACTOR);
      var lensInset = displayNumber("lensInset", 0, Math.min(width, height) / 3);
      var lensEffect = {
        hideScale: displayNumber("lensHideScale", 0, 1),
        labelRadius: displayNumber("lensLabelRadius", 0),
      };
      // Fraction of the way the lens moves towards its target each frame (at 60 fps).
      var lensEase = 1 - displayNumber("lensSmoothing", 0, 0.95);
      // Focus lens: the hovered neighbourhood is kept within this fraction of the way from the
      // lens centre to the canvas margin (see keepBox).
      var keepFraction = focusKeepFraction(magnification, KEEP_SCALE);
      // Labels are drawn only while the mouse is over the canvas or a pointer is down on it, fading
      // over `lensTransition` ms. A screen that can't hover (touch only) has no mouse to wait for,
      // so it keeps them.
      var canHover = !(window.matchMedia && window.matchMedia("(hover: none)").matches);
      var mouseOver = false;
      var labelsShown = 0;

      var atlas = buildLabelAtlas(
        nodes.map(function (n) {
          return n.text;
        }),
        fontPx,
        bodyFont,
        dpr,
        renderer.maxTextureSize,
        labelScale(magnification * layoutNodeScale(2)),
      );
      renderer.setLabelAtlas(atlas.canvas);

      var renderNodes = [];
      var renderById = new Map();
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var color =
          node.id === slug || node.external
            ? secondary
            : visited.has(node.id) || node.tag
              ? tertiary
              : palette.gray;
        // Pages are solid circles, tags hollow circles, and external links hollow diamonds.
        var hollow = node.tag || node.external;
        var renderNode = {
          sim: node,
          screen: { x: 0, y: 0, scale: 1, visibility: 1, labelRange: 1 },
          shape: node.external ? SHAPE_DIAMOND : SHAPE_DISC,
          fill: hollow ? palette.light : color,
          stroke: color,
          strokeFactor: hollow ? 0.25 : 0,
          label: atlas.rects[i],
          active: false,
          highlight: 0,
        };
        renderNodes.push(renderNode);
        renderById.set(node.id, renderNode);
      }
      // Nodes that a link with an image inside points to are drawn as plain nodes until their image
      // loads; then each shows its image in a ring of its colour, with no label. The atlas is
      // rebuilt (at most once a frame) as images arrive, and an image that fails leaves its node.
      var imageNodes = renderNodes.filter(function (n) {
        return !!n.sim.image;
      });
      var loadedImages = imageNodes.map(function () {
        return null;
      });
      var imagesStale = false;
      imageNodes.forEach(function (n, index) {
        loadImage(imageUrl(n.sim.image)).then(function (image) {
          if (stopAnimation || !image) return;
          loadedImages[index] = image;
          imagesStale = true;
        });
      });

      function updateImageAtlas() {
        // Images are drawn biggest at the lens centre, as labels are.
        var biggest = 0;
        for (var i = 0; i < imageNodes.length; i++) {
          biggest = Math.max(biggest, imageNodes[i].sim.radius);
        }
        // Only loaded images take a place in the atlas.
        var loaded = [];
        var owners = [];
        loadedImages.forEach(function (image, index) {
          if (!image) return;
          loaded.push(image);
          owners.push(imageNodes[index]);
        });
        var built = buildImageAtlas(
          loaded,
          imageCellSize(biggest * magnification * layoutNodeScale(2), dpr),
          renderer.maxTextureSize,
        );
        if (!built) return;
        renderer.setImageAtlas(built.canvas);
        owners.forEach(function (n, index) {
          var rect = built.rects[index];
          if (!rect) return;
          n.image = rect;
          n.shape = SHAPE_DISC;
          n.fill = palette.light;
          n.strokeFactor = IMAGE_RING;
        });
      }

      // Radii never change, so the largest one is fixed too.
      var maxRadius = 0;
      for (var j = 0; j < nodes.length; j++) maxRadius = Math.max(maxRadius, nodes[j].radius);

      // Obsidian draws one line for a pair of notes that link to each other, but an arrow for each.
      var renderLinks = model.links.map(function (link) {
        var hasReverse = model.linkKeys.has(link.target.id + "\n" + link.source.id);
        return {
          source: renderById.get(link.source.id),
          target: renderById.get(link.target.id),
          drawLine: !(hasReverse && link.source.id.localeCompare(link.target.id) < 0),
          active: false,
          highlight: 0,
        };
      });

      // --- Lens: world -> layout (fit) -> screen (lens). ---

      var lens = {
        mode: lensMode,
        width: width,
        height: height,
        margin: lensInset,
        cx: width / 2,
        cy: height / 2,
        magnification: lensMode === "focus" ? 1 : magnification,
        // Focus lens: how far the pull outside has turned into the lens inside.
        mix: lensMode === "focus" ? { magnification: magnification, amount: 0 } : null,
      };
      // Where the focus lens is heading (the pointer). Outside the canvas, the magnification dips
      // below 1 so the lens contracts the graph towards the mouse, from nothing `lensReach` pixels
      // away to `lensPull` at the edge (`lens.magnification`, eased towards `pullTarget`). Inside,
      // it's `magnification`. `inside` runs from 0 to 1 over `lensTransition` ms as the mouse
      // crosses the edge, and its eased value crossfades the two (`lens.mix.amount`); link pulls
      // follow it too.
      var lensTarget = [width / 2, height / 2];
      var pullTarget = 1;
      var inside = lensMode === "focus" ? 0 : 1;
      var insideTarget = inside;
      // Links near the lens get shorter rest lengths, more the closer the lens is to either end.
      var pullWeightMap = new Map();
      // The rest lengths the link force is using, by link index.
      var restLengths = model.links.map(function () {
        return baseLinkDistance;
      });
      var nextRestLengths = restLengths.slice();
      // Set whenever nodes or the lens may have moved, so the pull weights need recomputing.
      var pullStale = true;
      // Whether every rest length is the plain link distance, as it is with no pull.
      var restAtBase = true;
      var fit = { k: 1, x: width / 2, y: height / 2 };
      var firstFrame = true;
      // Scroll lens: the world point at the centre. Null follows the middle of the graph, as the
      // focus lens shows it with the mouse at the centre, until the user drags or a node is hovered.
      var scrollFocus = null;
      var velocity = [0, 0];
      // Scroll lens: where a tap sends the view, eased to the centre by stepView: a node (followed
      // as it moves, until the next touch) or a world point. Null when not heading anywhere.
      var panTarget = null;
      // Whether the tapped node has reached the centre (and taken the hover).
      var panArrived = false;

      function graphBounds() {
        var b = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (n.x < b.minX) b.minX = n.x;
          if (n.x > b.maxX) b.maxX = n.x;
          if (n.y < b.minY) b.minY = n.y;
          if (n.y > b.maxY) b.maxY = n.y;
        }
        return b;
      }

      function defaultScrollFocus() {
        var b = graphBounds();
        return isFinite(b.minX) ? [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2] : [0, 0];
      }

      /** Layout scale that fits bounds `b` inside the inset box, less `pad` pixels on each side. */
      function fitInside(b, pad) {
        var inner = 2 * (lensInset + Math.min(pad, Math.min(width, height) / 8));
        var fitX = Math.max(width - inner, 1) / Math.max(b.maxX - b.minX, 1);
        var fitY = Math.max(height - inner, 1) / Math.max(b.maxY - b.minY, 1);
        return clamp(Math.min(fitX, fitY, 1) * scale, MIN_ZOOM, MAX_ZOOM);
      }

      // The fit for the nodes where they are now; null until next needed after any of them move.
      var cachedTargetFit = null;
      function targetFit() {
        if (!cachedTargetFit) cachedTargetFit = computeTargetFit();
        return cachedTargetFit;
      }

      function computeTargetFit() {
        var b = graphBounds();
        if (!isFinite(b.minX)) return { k: 1, x: width / 2, y: height / 2 };
        // The whole graph fits inside the inset box; the lens only rearranges it. Fit the node
        // centres first, then again leaving room for the nodes drawn at that size. The scroll lens
        // fits the same way, then puts its focus at the centre: until it's dragged, exactly what
        // the focus lens shows with the mouse in the middle.
        var k = fitInside(b, 0);
        k = fitInside(b, maxRadius * layoutNodeScale(k));
        var f =
          lensMode === "scroll" && scrollFocus
            ? scrollFocus
            : [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2];
        return { k: k, x: width / 2 - k * f[0], y: height / 2 - k * f[1] };
      }

      /** Eases the fit and the lens towards their targets; true if anything moved. */
      function stepView(dt) {
        // Easing is per 60 fps frame, so the lens feels the same at any frame rate.
        var e = firstFrame ? 1 : 1 - Math.pow(1 - lensEase, dt / (1000 / 60));
        // Crossing the edge plays a fixed-length transition rather than chasing the mouse, so the
        // pull outside always turns into the lens inside (and back) at the same pace. Labels fade
        // in and out at the same pace.
        var step = firstFrame ? 1 : dt / lensTransition;
        var moved = false;
        var ease = 0.15;
        if (firstFrame) {
          fit = targetFit();
          moved = true;
        } else if (lensMode === "scroll") {
          // A tap eases its target to the centre, and keeps a node there while the physics moves
          // it; the next touch lets go.
          if (panTarget && !pointer) {
            var from = scrollFocus || defaultScrollFocus();
            var to = clampFocus([panTarget.x, panTarget.y]);
            var fx = lerp(from[0], to[0], e);
            var fy = lerp(from[1], to[1], e);
            if (Math.hypot(to[0] - fx, to[1] - fy) * fit.k * magnification < 0.5) {
              fx = to[0];
              fy = to[1];
              if (panTarget.id === undefined) {
                panTarget = null;
              } else if (!panArrived) {
                // A tapped node that has arrived takes the hover, even from a node whose links
                // the centre is still near (see hoverTarget).
                panArrived = true;
                if (enableHover) updateHoverInfo(panTarget.id);
              }
            }
            scrollFocus = [fx, fy];
          }
          // The scale follows the fit even while hovering, since the lens never leaves the centre
          // for it to zoom away from. The centre tracks the focus exactly, so dragging never lags.
          var ks = lerp(fit.k, targetFit().k, ease);
          var f = scrollFocus || defaultScrollFocus();
          moved = setFit(ks, width / 2 - ks * f[0], height / 2 - ks * f[1]);
        } else if (dragged || hoveredNodeId !== null) {
          // Hold the fit while dragging or hovering, so focus forces don't zoom the node back out.
        } else {
          var target = targetFit();
          var k = lerp(fit.k, target.k, ease);
          moved = setFit(k, lerp(fit.x, target.x, ease), lerp(fit.y, target.y, ease));
        }

        if (lensMode === "focus") {
          var c = clampCentre(lens, lensTarget[0], lensTarget[1]);
          var ec = dragged ? 1 : e;
          var lx = lerp(lens.cx, c[0], ec);
          var ly = lerp(lens.cy, c[1], ec);
          var pm = lerp(lens.magnification, pullTarget, e);
          if (Math.abs(pm - pullTarget) < 1e-3) pm = pullTarget;
          var ni = approach(inside, insideTarget, step);
          if (
            Math.abs(lx - lens.cx) > 0.01 ||
            Math.abs(ly - lens.cy) > 0.01 ||
            ni !== inside ||
            pm !== lens.magnification
          ) {
            moved = true;
          }
          lens.cx = lx;
          lens.cy = ly;
          inside = ni;
          // Crossfade the two lenses' layouts, rather than their magnifications: passing the
          // magnification through 1 would shrink the nodes the pull enlarged before the lens grew
          // them again.
          lens.magnification = pm;
          lens.mix.amount = smoothstep(0, 1, inside);
        } else if (!pointer && (velocity[0] !== 0 || velocity[1] !== 0)) {
          // Momentum after a fling, slowing down like a scroll view.
          panBy(velocity[0] * dt, velocity[1] * dt);
          var decay = Math.pow(0.94, dt / 16);
          velocity[0] *= decay;
          velocity[1] *= decay;
          if (Math.hypot(velocity[0], velocity[1]) < 0.01) velocity = [0, 0];
          moved = true;
        }
        var labelsTarget = !canHover || mouseOver || pointer ? 1 : 0;
        var nl = approach(labelsShown, labelsTarget, step);
        if (nl !== labelsShown) moved = true;
        labelsShown = nl;
        firstFrame = false;
        return moved;
      }

      /** Sets the fit; true if it changed noticeably. */
      function setFit(k, x, y) {
        var changed =
          Math.abs(k - fit.k) > fit.k * 1e-4 ||
          Math.abs(x - fit.x) > 0.01 ||
          Math.abs(y - fit.y) > 0.01;
        fit = { k: k, x: x, y: y };
        return changed;
      }

      /** Scroll lens: keeps a world point inside the graph's bounds, so it can't be lost. */
      function clampFocus(f) {
        var b = graphBounds();
        if (!isFinite(b.minX)) return f;
        return [clamp(f[0], b.minX, b.maxX), clamp(f[1], b.minY, b.maxY)];
      }

      /**
       * Scroll lens: moves the graph by a screen-space delta, one to one at the centre, as far as
       * the edge of the graph reaching the centre. A fling stops against that edge.
       */
      function panBy(dx, dy) {
        if (!scrollFocus) scrollFocus = defaultScrollFocus();
        var perPixel = 1 / (fit.k * magnification);
        var next = [scrollFocus[0] - dx * perPixel, scrollFocus[1] - dy * perPixel];
        scrollFocus = clampFocus(next);
        if (scrollFocus[0] !== next[0]) velocity[0] = 0;
        if (scrollFocus[1] !== next[1]) velocity[1] = 0;
      }

      /** The world point shown at a screen point. */
      function screenToWorld(sx, sy) {
        var u = unproject(lens, sx, sy);
        return [(u[0] - fit.x) / fit.k, (u[1] - fit.y) / fit.k];
      }

      // --- Interaction: hover, node dragging (focus lens), graph dragging (scroll lens), taps. ---

      var hoveredNodeId = null;
      var dirty = true;
      var pointer = null;
      // The node being dragged with the focus lens.
      var dragged = null;
      // Scroll lens: the centre of the canvas works as a mouse resting there, hovering whatever the
      // graph brings under it, from the first touch on (a resting mouse doesn't start a hover
      // either). With hover off, only while a finger is down.
      var centreHover = false;
      // The node syncPhysics last pinned.
      var pinned = null;
      // The hovered node and its direct neighbours, from applyHover; empty when nothing is hovered.
      var activeIds = new Set();
      // Scroll lens: how the hovered node's neighbours are spread round it: each one's place
      // (ringSlots) and the rings' radii in layout pixels, and in world units as the fit is now.
      // Null when nothing is hovered or the neighbours are left to the physics.
      var spread = null;
      // Where the mouse last was over the canvas, in canvas pixels; null once it leaves.
      var mousePoint = null;
      // The world point the hovered group is pulled towards: where the hovered node was when the
      // hover began, moved along with the group as the mouse shifts it.
      var focusPoint = null;
      // How far the graph is drawn as hovered (dimmed, other labels hidden), 0 to 1, fading
      // towards 1 while a node is hovered over `hoverFade` ms; see also each node's `highlight`.
      var hoverShown = 0;
      // Whether the hover highlight was still fading when the last frame was drawn.
      var highlightFading = false;
      // When the current hover or drag began (performance.now() time): the physics settles from it.
      var settleStart = 0;
      renderer.onRestored = function () {
        dirty = true;
      };

      // The RenderNode being hovered, or null.
      function hoveredNode() {
        return hoveredNodeId !== null ? renderById.get(hoveredNodeId) || null : null;
      }

      // Wakes the physics to at least `alpha`.
      function warm(alpha) {
        if (simulation.alpha() < alpha) simulation.alpha(alpha);
      }

      // Pins the dragged node, or else the hovered one, and keeps the physics warm while either
      // lasts: like Obsidian, a held node reheats it less than full strength. Either way the
      // hovered group gathers around `focusPoint`. A hover simulates that group apart from the
      // rest; a drag keeps every force acting across the whole graph, so links stay springs and
      // pull the rest of the graph along after the group. Call after changing `dragged`,
      // `hoveredNodeId` or `focusPoint`.
      function syncPhysics() {
        var hovered = hoveredNode();
        var pin = dragged || (hovered ? hovered.sim : null);
        if (pinned && pinned !== pin) {
          pinned.fx = null;
          pinned.fy = null;
        }
        if (pin && pin !== pinned) {
          pin.fx = pin.x;
          pin.fy = pin.y;
        }
        pinned = pin;
        simulation.isolate(activeIds, !dragged);
        simulation.focusCentre(focusPoint);
        simulation.alphaTarget(dragged ? 0.3 : hovered ? 0.18 : 0);
        settleStart = performance.now();
      }

      function updateHoverInfo(newHoveredId) {
        if (newHoveredId === hoveredNodeId) return;
        hoveredNodeId = newHoveredId;
        // The hovered node and its direct neighbours, simulated only against each other (and the
        // rest only against the rest) unless a node is being dragged.
        activeIds = applyHover(renderNodes, renderLinks, newHoveredId);
        // The hovered group gathers around the hovered node, wherever the mouse goes after.
        var hovered = hoveredNode();
        focusPoint =
          hovered && isFinite(hovered.sim.x) && isFinite(hovered.sim.y)
            ? [hovered.sim.x, hovered.sim.y]
            : null;
        // The scroll lens hovers at the centre, wherever the mouse is: hold that spot still.
        if (lensMode === "scroll" && newHoveredId !== null && !scrollFocus) {
          scrollFocus = defaultScrollFocus();
        }
        spread = spreadFor(hoveredNode());
        updateSpread();
        syncPhysics();
        warm(0.2);
        pullStale = true;
        if (lensMode === "focus") canvas.style.cursor = newHoveredId !== null ? "pointer" : "";
        dirty = true;
      }

      // Moves the highlighted nodes as one, against the mouse moving from screen point `from` to
      // `to`: by hoverShift times how far the graph point under the mouse moved, through the lens
      // as it is now. Moving along a highlighted link keeps the link under the mouse and brings
      // the neighbour at its end in. Works whether or not the physics has stopped. Only a mouse
      // moving away from the canvas centre shifts them, so they only ever move inwards and are
      // never pushed out against the edge.
      function shiftFocus(from, to) {
        var midX = width / 2;
        var midY = height / 2;
        if (Math.hypot(to[0] - midX, to[1] - midY) <= Math.hypot(from[0] - midX, from[1] - midY)) {
          return;
        }
        var a = screenToWorld(from[0], from[1]);
        var b = screenToWorld(to[0], to[1]);
        var dx = (a[0] - b[0]) * hoverShift;
        var dy = (a[1] - b[1]) * hoverShift;
        if (!isFinite(dx) || !isFinite(dy) || (dx === 0 && dy === 0)) return;
        for (var i = 0; i < renderNodes.length; i++) {
          if (!renderNodes[i].active) continue;
          var n = renderNodes[i].sim;
          n.x += dx;
          n.y += dy;
          // The hovered node is pinned: move its pin with it.
          if (n.fx != null) n.fx += dx;
          if (n.fy != null) n.fy += dy;
        }
        cachedTargetFit = null;
        if (focusPoint) {
          focusPoint = [focusPoint[0] + dx, focusPoint[1] + dy];
          simulation.focusCentre(focusPoint);
        }
        pullStale = true;
        dirty = true;
      }

      function openNode(n) {
        if (n.external) {
          window.open(n.id, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = resolveBasePath(n.id);
        }
      }

      function localPoint(event) {
        var rect = canvas.getBoundingClientRect();
        return [event.clientX - rect.left, event.clientY - rect.top];
      }

      // The node under p. The hovered node keeps the hover for as long as the pointer is on it, so
      // a neighbour drifting under the pointer can't take it over.
      function pickNode(p) {
        return hitTest(renderNodes, p[0], p[1], hoveredNode());
      }

      // The node to hover with the mouse at p: as pickNode, except that the hover stays put while
      // the mouse is near one of its highlighted links, passing only to a neighbour it reaches.
      function hoverIdAt(p) {
        var hit = hoverTarget(renderNodes, renderLinks, p[0], p[1], hoveredNode(), hoverLinkSlack);
        return hit ? hit.sim.id : null;
      }

      // Scroll lens: the node that would be hovered at the centre now.
      function centreHoverId() {
        return hoverIdAt([lens.cx, lens.cy]);
      }

      function onPointerDown(event) {
        if (pointer || (event.pointerType === "mouse" && event.button !== 0)) return;
        var p = localPoint(event);
        mousePoint = p;
        if (event.pointerType !== "touch") mouseOver = true;
        var hit = pickNode(p);
        pointer = {
          id: event.pointerId,
          start: p,
          last: p,
          lastTime: event.timeStamp,
          startTime: event.timeStamp,
          moved: false,
          // Scroll lens: the node in the lens, which a tap opens rather than brings in. Only one
          // already shown as hovered, so the first touch never opens a page.
          openable: lensMode !== "scroll" ? null : enableHover ? hoveredNodeId : centreHoverId(),
        };
        velocity = [0, 0];
        if (canvas.setPointerCapture) {
          try {
            canvas.setPointerCapture(event.pointerId);
          } catch (_) {
            // Synthetic pointers can't be captured.
          }
        }
        if (lensMode === "focus") {
          lensTarget = p;
          insideTarget = 1;
          pullTarget = edgePull;
          if (hit && enableDrag && event.pointerType !== "touch") {
            dragged = hit.sim;
            syncPhysics();
            warm(0.3);
          }
          updateHoverInfo(hit ? hit.sim.id : null);
        } else {
          // Scroll lens: a touch stops a tap's pan and wakes the hover at the centre.
          panTarget = null;
          centreHover = true;
          if (spot) spot.classList.add("active", "touched");
          dirty = true;
        }
      }

      function onPointerMove(event) {
        var p = localPoint(event);
        var previous = mousePoint;
        mousePoint = p;
        if (!pointer || event.pointerId !== pointer.id) {
          // Plain hovering; the focus lens follows the mouse from onWindowPointerMove.
          if (event.pointerType === "touch") return;
          if (!mouseOver) dirty = true;
          mouseOver = true;
          if (!enableHover || lensMode === "scroll") {
            // Still show that nodes are clickable, without any hover effect. The scroll lens
            // hovers at the centre, not under the mouse.
            canvas.style.cursor = pickNode(p) ? "pointer" : "";
            return;
          }
          var before = hoveredNodeId;
          updateHoverInfo(hoverIdAt(p));
          if (previous && hoveredNodeId !== null && hoveredNodeId === before) {
            shiftFocus(previous, p);
          }
          return;
        }

        var dx = p[0] - pointer.last[0];
        var dy = p[1] - pointer.last[1];
        var dt = Math.max(event.timeStamp - pointer.lastTime, 1);
        pointer.last = p;
        pointer.lastTime = event.timeStamp;
        if (Math.hypot(p[0] - pointer.start[0], p[1] - pointer.start[1]) > 6) pointer.moved = true;

        if (lensMode === "focus") {
          // A dragged node is moved to the pointer by the frame loop, through the lens as it is then.
          lensTarget = p;
        } else if (pointer.moved && enableDrag) {
          panBy(dx, dy);
          // Smoothed pointer velocity, in pixels per millisecond, for the fling.
          velocity = [0.7 * velocity[0] + (0.3 * dx) / dt, 0.7 * velocity[1] + (0.3 * dy) / dt];
        }
        dirty = true;
      }

      function onPointerUp(event) {
        if (!pointer || event.pointerId !== pointer.id) return;
        var p = localPoint(event);
        var tap = !pointer.moved && event.timeStamp - pointer.startTime < 500;
        // A pause before letting go cancels the fling.
        if (event.timeStamp - pointer.lastTime > 80) velocity = [0, 0];
        var openable = pointer.openable;
        if (spot) spot.classList.remove("active");
        dragged = null;
        syncPhysics();
        pointer = null;
        // A finger has no hover, so the focus lens lets go when it lifts.
        if (lensMode === "focus" && event.pointerType !== "mouse") {
          insideTarget = 0;
          pullTarget = 1;
        }
        if (event.type === "pointerup" && tap) {
          var hit = pickNode(p);
          if (lensMode === "focus") {
            if (hit) openNode(hit.sim);
          } else if (hit && hit.sim.id === openable) {
            openNode(hit.sim);
          } else if (hit) {
            // Scroll lens: a tap brings the node into the lens (following it while the physics
            // moves it), or else the spot tapped. Tapping the node in the lens opens it.
            panTarget = hit.sim;
            panArrived = false;
          } else {
            var w = screenToWorld(p[0], p[1]);
            if (isFinite(w[0]) && isFinite(w[1])) panTarget = { x: w[0], y: w[1] };
          }
          if (panTarget) velocity = [0, 0];
        }
        if (lensMode === "scroll") {
          // The centre keeps its hover after the finger lifts, unless hover is off.
          if (!enableHover) updateHoverInfo(null);
        } else if (event.pointerType === "touch" || !enableHover) {
          updateHoverInfo(null);
        }
        // Without hover, a mouse still resting on a node keeps the pointer cursor.
        if (
          (!enableHover || lensMode === "scroll") &&
          event.pointerType !== "touch" &&
          pickNode(p)
        ) {
          canvas.style.cursor = "pointer";
        }
        dirty = true;
      }

      function onPointerLeave(event) {
        if (pointer || event.pointerType === "touch") return;
        mousePoint = null;
        mouseOver = false;
        dirty = true;
        if (lensMode === "scroll") canvas.style.cursor = "";
        else updateHoverInfo(null);
      }

      // The focus lens watches the mouse across the whole page, so it can start working before
      // the mouse reaches the graph.
      function onWindowPointerMove(event) {
        if (lensMode !== "focus" || event.pointerType === "touch") return;
        if (pointer && event.pointerId === pointer.id) return;
        var rect = canvas.getBoundingClientRect();
        var outside = distanceOutside(
          event.clientX,
          event.clientY,
          rect.left,
          rect.top,
          rect.left + rect.width,
          rect.top + rect.height,
        );
        // Approaching from outside: a pull that grows linearly. Inside: the full lens, with the
        // pull held at its edge value so leaving again starts from there.
        var nextPull = outside > 0 ? 1 - lensPull * lensStrength(outside, lensReach) : edgePull;
        var nextInside = outside > 0 ? 0 : 1;
        if (nextPull === pullTarget && nextPull === 1 && nextInside === insideTarget) return;
        lensTarget = [event.clientX - rect.left, event.clientY - rect.top];
        pullTarget = nextPull;
        insideTarget = nextInside;
        dirty = true;
      }

      function onDocumentMouseLeave() {
        if (pointer) return;
        mouseOver = false;
        insideTarget = 0;
        pullTarget = 1;
        dirty = true;
      }

      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);
      canvas.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onDocumentMouseLeave);

      var scene = createScene();
      // No label text is drawn outside the label radius around the lens centre.
      var labelClip = { x: lens.cx, y: lens.cy, radius: lensEffect.labelRadius };
      var sceneInput = {
        nodes: renderNodes,
        links: renderLinks,
        hoveredId: null,
        options: sceneOptions,
        palette: palette,
        bounds: { width: width, height: height, padding: 4 },
        labelClip: labelClip,
        labelOpacity: 0,
        hoverAmount: 0,
      };

      // Keeps the hovered neighbourhood where the lens draws it at least its plain size (keepBox
      // around the lens centre, in world space), so hovering a node near the edge swings its
      // neighbours round to the open side instead of squeezing them against the rim. A spread on
      // the scroll lens widens the box to take in its rings.
      function updateKeepBox() {
        if (hoveredNodeId === null || !(fit.k > 0)) {
          simulation.focusBounds(null);
          return;
        }
        var b = keepBox(lens, spread ? Math.max(keepFraction, spread.keep) : keepFraction);
        simulation.focusBounds([
          (b[0] - fit.x) / fit.k,
          (b[1] - fit.y) / fit.k,
          (b[2] - fit.x) / fit.k,
          (b[3] - fit.y) / fit.k,
        ]);
      }

      // Scroll lens: distance from the centre along the canvas's shorter side, where the lens is
      // tightest, from layout to screen pixels and back.
      function layoutToScreenRadius(d) {
        var p =
          width <= height
            ? project(lens, lens.cx + d, lens.cy)
            : project(lens, lens.cx, lens.cy + d);
        return Math.hypot(p.x - lens.cx, p.y - lens.cy);
      }
      function screenToLayoutRadius(r) {
        var u =
          width <= height
            ? unproject(lens, lens.cx + r, lens.cy)
            : unproject(lens, lens.cx, lens.cy + r);
        return Math.hypot(u[0] - lens.cx, u[1] - lens.cy);
      }

      // Scroll lens: spreads the hovered node's neighbours evenly round it, `lensSpread` pixels
      // apart on screen, so a crowded node's links can each be followed and its neighbours tapped.
      // The rings stay clear of the node, drawn magnified at the centre, and reach no further
      // than where the lens still draws the neighbours without fading them, unless the node
      // leaves less than a gap of room. Null if there is nothing to spread. Part of the hover: with
      // hover off, a quick press would only shuffle the neighbours and let them go again.
      function spreadFor(hovered) {
        if (lensMode !== "scroll" || !enableHover || !(lensSpread > 0) || !hovered) return null;
        var neighbours = [];
        activeIds.forEach(function (id) {
          var n = renderById.get(id);
          if (n && id !== hovered.sim.id) neighbours.push(n.sim);
        });
        var inner = hovered.sim.radius * magnification * layoutNodeScale(fit.k) + 0.75 * lensSpread;
        var shown =
          lensEffect.hideScale > 0 ? focusKeepFraction(magnification, lensEffect.hideScale) : 0.9;
        var outer = Math.max(
          layoutToScreenRadius(0.95 * Math.max(keepFraction, shown) * lensReachShort()),
          inner + lensSpread,
        );
        var radii = spreadRadii(neighbours.length, lensSpread, inner, outer);
        if (radii.length === 0) return null;
        var layoutRadii = radii.map(screenToLayoutRadius);
        return {
          hub: hovered.sim,
          slots: ringSlots(hovered.sim, neighbours, radii.length),
          radii: layoutRadii,
          world: radii.map(function () {
            return 0;
          }),
          // The keep box has to reach round the outer ring, or it would push it back in.
          keep: Math.min(1, (1.05 * layoutRadii[0]) / lensReachShort()),
        };
      }

      // Layout pixels from the centre to the inset margin along the canvas's shorter side.
      function lensReachShort() {
        return Math.max(
          Math.min(width, height) / 2 - Math.min(lensInset, width / 2, height / 2),
          1,
        );
      }

      // Hands the spread to the physics in world units, as the fit is now.
      function updateSpread() {
        if (!spread || !(fit.k > 0)) {
          simulation.focusRing(null, null, []);
          return;
        }
        for (var i = 0; i < spread.radii.length; i++) spread.world[i] = spread.radii[i] / fit.k;
        simulation.focusRing(spread.hub, spread.slots, spread.world);
      }

      // Reads the nodes' `screen` positions, so run it after they are projected.
      function updateLinkPull() {
        if (!pullStale) return;
        pullStale = false;
        // While hovering, only the hovered node's links are pulled in, and harder.
        var amount =
          hoveredNodeId !== null ? hoverLinkPull : linkPull * (lens.mix ? lens.mix.amount : 1);
        // A spread sets the hovered node's links to its rings' radii instead.
        var spreading = !!spread && fit.k > 0;
        // No pull, and none left to undo: every link is already at its plain length.
        if (amount === 0 && restAtBase && !spreading) return;
        pullWeightMap.clear();
        if (hoveredNodeId !== null) {
          pullWeightMap.set(hoveredNodeId, 1);
        } else if (amount > 0) {
          pullWeights(renderNodes, lens.cx, lens.cy, linkPullRadius, pullWeightMap);
        }
        var change = 0;
        for (var i = 0; i < model.links.length; i++) {
          var link = model.links[i];
          var slot = null;
          if (spreading) {
            if (link.source === spread.hub) slot = spread.slots.get(link.target.id);
            else if (link.target === spread.hub) slot = spread.slots.get(link.source.id);
          }
          var d = slot
            ? spread.world[slot.ring]
            : pulledLinkDistance(
                baseLinkDistance,
                amount,
                pullWeightMap.get(link.source.id) || 0,
                pullWeightMap.get(link.target.id) || 0,
              );
          nextRestLengths[i] = d;
          change = Math.max(change, Math.abs(d - restLengths[i]));
        }
        // Only touch the simulation once a rest length has moved noticeably, so it can cool down
        // and the graph goes idle while the lens rests.
        if (!(change > PULL_TOLERANCE * Math.max(baseLinkDistance, 1))) return;
        var swap = restLengths;
        restLengths = nextRestLengths;
        nextRestLengths = swap;
        restAtBase = amount === 0 && !spreading;
        // D3 caches rest lengths when they're set, so hand it the new ones.
        linkSpring.distance(function (_link, index) {
          return restLengths[index];
        });
        // Wake the physics just enough for the springs to follow. Repulsion, centering and
        // collision then rebalance the layout around the new lengths.
        warm(PULL_ALPHA);
      }

      // One loop: step the physics, place everything through the fit and lens, build the frame's
      // instance buffers and draw them, then update link rest lengths for the next step.
      var stopAnimation = false;
      var lastTime = performance.now();
      function animate(now) {
        if (stopAnimation) return;
        var dt = clamp((now || performance.now()) - lastTime, 0, 50);
        lastTime = now || performance.now();

        if (stepView(dt)) {
          dirty = true;
          pullStale = true;
        }
        // While hovering or dragging, the rest of the graph and then the hovered group ease to a
        // stop; each drag move restarts the clock. Once both have, the physics isn't stepped at
        // all; the hovered group still moves against the mouse (shiftFocus).
        if (dragged && pointer) {
          // Re-pin every frame, so the held node sits exactly under the pointer.
          var w = screenToWorld(pointer.last[0], pointer.last[1]);
          // Moving the held node is like hovering it afresh: its neighbourhood gathers around
          // where it is now, and the physics runs again before settling as it does for a hover.
          var moved = Math.hypot(w[0] - dragged.x, w[1] - dragged.y);
          if (moved > DRAG_WAKE_PIXELS / Math.max(fit.k, 1e-9)) {
            settleStart = lastTime;
            warm(0.3);
          }
          dragged.fx = dragged.x = w[0];
          dragged.fy = dragged.y = w[1];
          cachedTargetFit = null;
          focusPoint = [w[0], w[1]];
          simulation.focusCentre(focusPoint);
          dirty = true;
        }
        var still = false;
        updateKeepBox();
        updateSpread();
        if (hoveredNodeId !== null || dragged) {
          var elapsed = lastTime - settleStart;
          var focusMotion = settleFactor(elapsed, focusHold, settleFade);
          // A drag moves the whole graph as one, on the hovered group's schedule.
          var restMotion = dragged ? focusMotion : settleFactor(elapsed, restHold, settleFade);
          simulation.settle(focusMotion, restMotion);
          // Settled, but still stepped while a neighbour is out of view or out of its place in
          // the spread, so it is brought there.
          var tolerance = KEEP_TOLERANCE / Math.max(fit.k, 1e-9);
          still =
            focusMotion === 0 &&
            restMotion === 0 &&
            !simulation.focusOutOfBounds(tolerance) &&
            !simulation.focusOffRing(tolerance);
        } else {
          simulation.settle(1, 1);
        }
        if (!still && simulation.alpha() >= simulation.alphaMin()) {
          simulation.tick();
          cachedTargetFit = null;
          dirty = true;
          pullStale = true;
        }

        if (imagesStale) {
          imagesStale = false;
          updateImageAtlas();
          dirty = true;
        }
        if (dirty || highlightFading) {
          dirty = false;
          projectNodes(renderNodes, fit, lens, lensEffect);
          // Nodes and the lens move under a resting mouse too, so check what it is over now. The
          // scroll lens's mouse rests at the centre, with the graph dragged and flung beneath it.
          if (lensMode === "scroll") {
            if (centreHover && (enableHover || pointer)) updateHoverInfo(centreHoverId());
          } else if (hoveredNodeId !== null && mousePoint && !pointer) {
            updateHoverInfo(hoverIdAt(mousePoint));
          }
          // Fade the highlight towards whatever is hovered now.
          var fadeStep = hoverFade > 0 ? dt / hoverFade : 1;
          var shownTarget = hoveredNodeId !== null ? 1 : 0;
          hoverShown = approach(hoverShown, shownTarget, fadeStep);
          highlightFading =
            stepHighlight(renderNodes, renderLinks, fadeStep) || hoverShown !== shownTarget;
          sceneInput.hoveredId = hoveredNodeId;
          sceneInput.hoverAmount = smoothstep(0, 1, hoverShown);
          labelClip.x = lens.cx;
          labelClip.y = lens.cy;
          sceneInput.labelOpacity = smoothstep(0, 1, labelsShown);
          buildScene(sceneInput, scene);
          renderer.render(scene);
        }
        updateLinkPull();

        requestAnimationFrame(animate);
      }
      animate();

      return function () {
        stopAnimation = true;
        simulation.stop();
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("pointermove", onWindowPointerMove);
        document.documentElement.removeEventListener("mouseleave", onDocumentMouseLeave);
        renderer.destroy();
      };
    }

    var localCleanups = [];
    var globalCleanups = [];
    var currentRenderGeneration = 0;
    // Bumped whenever the global graphs are torn down, so a render still in flight is stopped too.
    var globalGeneration = 0;

    function cleanupLocal() {
      for (var i = 0; i < localCleanups.length; i++) {
        localCleanups[i]();
      }
      localCleanups = [];
    }

    function cleanupGlobal() {
      globalGeneration++;
      for (var i = 0; i < globalCleanups.length; i++) {
        globalCleanups[i]();
      }
      globalCleanups = [];
    }

    var globalContainers = [];
    var globalIcons = [];
    var documentClickHandler = null;
    var documentKeydownHandler = null;
    var iconClickHandler = null;

    // Whether `e` was dispatched through an element matching `selector`. The path is fixed when the
    // event is dispatched, so a click that re-renders the graph (detaching its target, such as the
    // tag toggle) still counts as inside it.
    function clickedWithin(e, selector) {
      var path = e.composedPath ? e.composedPath() : [e.target];
      for (var i = 0; i < path.length; i++) {
        if (path[i].matches && path[i].matches(selector)) return true;
      }
      return false;
    }

    function hideGlobalGraph() {
      cleanupGlobal();
      for (var i = 0; i < globalContainers.length; i++) {
        globalContainers[i].classList.remove("active");
        var sidebar = globalContainers[i].closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "";
        }
      }
    }

    function anyGlobalGraphActive() {
      for (var i = 0; i < globalContainers.length; i++) {
        if (globalContainers[i].classList.contains("active")) {
          return true;
        }
      }
      return false;
    }

    function showGlobalGraph() {
      cleanupGlobal();
      var generation = globalGeneration;
      var currentSlug = getSlugFromUrl();
      for (var i = 0; i < globalContainers.length; i++) {
        var container = globalContainers[i];
        container.classList.add("active");
        var sidebar = container.closest(".sidebar");
        if (sidebar) {
          sidebar.style.zIndex = "1";
        }

        var graphContainer = container.querySelector(".global-graph-container");
        if (graphContainer) {
          (function (gc) {
            renderGraph(gc, currentSlug, undefined)
              .then(function (cleanup) {
                // Closed (or reopened) while rendering: this graph is no longer wanted.
                if (generation !== globalGeneration) cleanup();
                else globalCleanups.push(cleanup);
              })
              .catch(function (err) {
                console.error("[Graph] Global render error:", err);
              });
          })(graphContainer);
        }
      }
    }

    function toggleGlobalGraph() {
      if (anyGlobalGraphActive()) {
        hideGlobalGraph();
      } else {
        showGlobalGraph();
      }
    }

    function renderLocal() {
      cleanupLocal();
      var thisGeneration = ++currentRenderGeneration;
      var slug = getSlugFromUrl();
      addToVisited(slug);

      var localContainers = document.querySelectorAll(".graph-container");
      for (var i = 0; i < localContainers.length; i++) {
        (function (container) {
          renderGraph(container, slug, thisGeneration)
            .then(function (cleanup) {
              if (thisGeneration === currentRenderGeneration) {
                localCleanups.push(cleanup);
              }
            })
            .catch(function (err) {
              console.error("[Graph] Local render error:", err);
            });
        })(localContainers[i]);
      }
    }

    function handleNav(e) {
      var slug = e.detail ? e.detail.url : getSlugFromUrl();
      addToVisited(simplifySlug(slug));

      renderLocal();

      globalContainers = Array.from(document.querySelectorAll(".global-graph-outer"));

      if (iconClickHandler) {
        for (var i = 0; i < globalIcons.length; i++) {
          globalIcons[i].removeEventListener("click", iconClickHandler);
        }
      }

      globalIcons = Array.from(document.querySelectorAll(".global-graph-icon"));
      iconClickHandler = function () {
        toggleGlobalGraph();
      };
      for (var i = 0; i < globalIcons.length; i++) {
        globalIcons[i].addEventListener("click", iconClickHandler);
      }

      if (documentClickHandler) {
        document.removeEventListener("click", documentClickHandler);
      }
      documentClickHandler = function (e) {
        if (
          anyGlobalGraphActive() &&
          !clickedWithin(e, ".global-graph-container, .global-graph-icon")
        ) {
          hideGlobalGraph();
        }
      };
      document.addEventListener("click", documentClickHandler);

      if (documentKeydownHandler) {
        document.removeEventListener("keydown", documentKeydownHandler);
      }
      documentKeydownHandler = function (e) {
        if (e.key === "Escape") {
          if (anyGlobalGraphActive()) {
            hideGlobalGraph();
          }
          return;
        }

        if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
          e.preventDefault();
          toggleGlobalGraph();
        }
      };
      document.addEventListener("keydown", documentKeydownHandler);

      if (anyGlobalGraphActive()) {
        showGlobalGraph();
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        handleNav({ detail: { url: getSlugFromUrl() } });
      });
    } else {
      handleNav({ detail: { url: getSlugFromUrl() } });
    }
    document.addEventListener("prenav", function () {
      cleanupLocal();
      cleanupGlobal();
    });
    document.addEventListener("nav", handleNav);
    document.addEventListener("render", handleNav);
    document.addEventListener("themechange", rerenderAll);
  }
})();
