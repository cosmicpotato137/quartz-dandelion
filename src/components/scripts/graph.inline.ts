// @ts-nocheck
import {
  removeAllChildren,
  getBasePath,
  getFullSlugFromUrl,
  simplifySlug,
  resolveBasePath,
} from "@quartz-community/utils";
import { parseRgb } from "./color";
import { imageLayerSize, loadImage, renderImageLayer } from "./images";
import { buildLabelAtlas } from "./labels";
import {
  buildGraphModel,
  createSimulation,
  pulledLinkDistance,
  planRings,
  ringSlots,
  settleFactor,
  validScale,
} from "./layout";
import { clamp, easeFactor, lerp, smoothstep } from "./math";
import {
  defaultDisplayOptions,
  defaultForceOptions,
  repelStrength,
  sliderToStrength,
} from "./obsidian";
import {
  clampCentre,
  distanceOutside,
  effectiveMargin,
  focusKeepFraction,
  goneScale,
  keepBox,
  lensStrength,
  project,
  shiftAlong,
  unproject,
} from "./lens";
import { MAX_DPR, createRenderer } from "./renderer";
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
import { externalLinksSlug, graphConfigSlug, linkImagesSlug, mergeGraphConfig } from "./shared";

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
  // How warm a director's `spacing` change makes the physics, so the layout grows or shrinks to it.
  var SPACING_ALPHA = 0.3;
  // Hover pulls the hovered node's links in this much harder than merely passing close to a node.
  var HOVER_PULL_FACTOR = 1.8;
  // While a node is hovered, nodes revealed during the hover are kept where the lens draws them at
  // least this many times their plain size, so none is squeezed against the edge and hidden.
  var KEEP_SCALE = 1;
  // Pixels (in layout space) a kept node may stray before the frozen physics is woken to bring it
  // back.
  var KEEP_TOLERANCE = 0.5;
  // Pixels (in layout space) a dragged node must move in a frame to wake the physics again.
  var DRAG_WAKE_PIXELS = 0.5;
  // Width of the ring round a node drawn as an image, as a fraction of its radius.
  var IMAGE_RING = 0.12;
  // Scroll lens: a touch on a graph still gliding faster than this (pixels per millisecond) after
  // a fling only stops it, so a tap meant to stop the graph never opens a page.
  var FLING_STOP = 0.02;
  // One frame at 60 fps, in milliseconds: how far time moves on in the first frame after the
  // frame loop has slept.
  var FRAME_MS = 1000 / 60;
  // A graph bigger than the canvas (see `nodeSpacing`) is simulated only round the view: in a box
  // this many times the canvas, centred on it. Nodes further out are held still.
  var SIM_WINDOW = 1.5;
  // That box is only moved once the view has moved this fraction of the canvas, or zoomed by this
  // fraction, since moving it rebuilds the pairwise forces.
  var SIM_WINDOW_SLACK = 0.1;
  // Nothing is held still until the first layout has cooled to this alpha, so the graph unfolds
  // from d3's starting spiral as a whole.
  var SIM_SETTLED_ALPHA = 0.05;
  // Nodes revealed `whenSeen` are laid out on a copy of the physics, alongside the graph on screen:
  // it is stepped (at least once) for up to this many milliseconds a frame.
  var SHADOW_LAYOUT_BUDGET = 4;
  // How warm the physics is made when those nodes come into play, already in their places: just
  // enough for the graph to settle round them.
  var SHADOW_INSERT_WARMTH = 0.05;
  // Focus lens edge pan: how fast the view moves with the mouse on the canvas edge, in lengths of
  // the canvas's shorter side per second.
  var EDGE_PAN_SPEED = 0.8;
  // Zooming with the mouse wheel eases this fraction of the way to the new zoom each frame (at
  // 60 fps).
  var ZOOM_EASE = 0.3;

  function numberOr(value, fallback) {
    return typeof value === "number" && isFinite(value) ? value : fallback;
  }

  // Half of a box size given as [width, height] or one number for both; null for no box.
  function halfBox(box) {
    var bw = Array.isArray(box) ? box[0] : box;
    var bh = Array.isArray(box) ? box[1] : box;
    return bw > 0 && bh > 0 ? [bw / 2, bh / 2] : null;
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

    var homeIconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>' +
      '<polyline points="9 22 9 12 15 12 15 22"/></svg>';

    var locateIconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/>' +
      '<line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/>' +
      '<line x1="12" y1="22" x2="12" y2="18"/></svg>';

    // A button for the row in the graph's top right corner (`.graph-controls`), showing `label`
    // as its tooltip (see graph.scss) and naming it by it.
    function graphButton(controls, className, icon, label, onClick) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.innerHTML = icon;
      button.setAttribute("data-tooltip", label);
      button.setAttribute("aria-label", label);
      button.addEventListener("click", onClick);
      controls.appendChild(button);
      return button;
    }

    function addTagToggle(controls, hidden) {
      var button = graphButton(
        controls,
        "graph-tags-toggle",
        tagIconSvg,
        hidden ? "Show tags" : "Hide tags",
        function () {
          setHideTags(!hideTagsState);
          rerenderAll();
        },
      );
      button.setAttribute("aria-pressed", hidden ? "true" : "false");
      // A toggle button keeps one label; aria-pressed says whether tags are currently hidden.
      button.setAttribute("aria-label", "Hide tags");
    }

    // The files the GraphExternalLinks emitter writes (see shared.ts), by slug: each fetched once,
    // and only if a graph needs it. One that can't be loaded is {}.
    var emittedData = new Map();
    function getEmitted(slug, what) {
      if (!emittedData.has(slug)) {
        emittedData.set(
          slug,
          fetch(resolveBasePath(slug + ".json"))
            .then(function (res) {
              return res.ok ? res.json() : {};
            })
            .catch(function (err) {
              console.warn("[Graph] Could not load " + what + ":", err);
              return {};
            }),
        );
      }
      return emittedData.get(slug);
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

    // `director` (optional, see the scripting API at the end of this file) lets another script run
    // the graph: show only some nodes at first and reveal the rest over time, react to hovers,
    // keep some nodes from opening their pages, and so on. Without one, every node is shown.
    async function renderGraph(graph, fullSlug, renderGeneration, director) {
      // A graph drawn through the scripting API, rather than one of the page's own.
      var directed = !!director;
      director = director || {};
      var slug = simplifySlug(fullSlug);
      if (slug === "") slug = "index";
      var visited = getVisited();
      removeAllChildren(graph);

      function isStale() {
        return renderGeneration !== undefined && renderGeneration !== currentRenderGeneration;
      }
      if (isStale()) return function () {};

      var config = JSON.parse(graph.dataset["cfg"] || "{}");
      // A director can start from the site's own local or global graph settings, with the
      // container's settings over them, so its graph looks and behaves exactly like the site's.
      if (director.baseConfig === "global" || director.baseConfig === "local") {
        var configs = await getEmitted(graphConfigSlug, "the graph settings");
        if (isStale()) return function () {};
        var base = configs[director.baseConfig === "local" ? "localGraph" : "globalGraph"];
        if (base && typeof base === "object") {
          config = mergeGraphConfig(base, config);
        } else {
          console.warn("[Graph] No graph settings to start from; using the defaults.");
        }
      }
      var display = config.display || {};
      var forces = config.forces || {};
      // Whether a mouse can move nodes around (focus lens). A finger or pen never does, so this is
      // always off on touch screens. It has nothing to do with scrolling the scroll lens by touch
      // and drag, which always works.
      var enableDrag = config.drag;
      // Hover effects (highlight, pinning, regrouped physics, link pull, shift against the mouse).
      // Off, pointing at a node, pressing it or scrolling it under the lens centre highlights
      // nothing: only a mouse dragging a node (`drag`) or a selecting tap (tapAction "select") does.
      var enableHover = config.hover !== false;
      // Scroll lens (touch screens): what a tap on a node does. "open" (the default) opens it.
      // "select" brings it into the lens and highlights it, and a second tap on it opens it; a tap
      // on a highlighted neighbour selects that one, and a tap anywhere else only clears the
      // highlight. With nothing highlighted, a tap on empty space brings that spot in. Selecting
      // is then the only way a node is highlighted: the centre no longer highlights whatever is
      // scrolled under it.
      var tapSelects = config.tapAction === "select";
      var scale = numberOr(config.scale, 1);
      var fontSize = numberOr(config.fontSize, 0.6);
      var focusOnHover = !!config.focusOnHover;
      // Zooming (the mouse wheel or a trackpad pinch round the pointer, a two-finger pinch on a
      // touch screen), from `maxZoomOut` to `maxZoomIn` percent of the size the graph is first
      // drawn at. A directed graph zooms only once its director allows it (see `allowZoom`).
      var zoomOption = config.zoom === true;
      var zoomEnabled = zoomOption && (!directed || director.zoom === true);
      var zoomMin = clamp(numberOr(config.maxZoomOut, 25), 1, 100) / 100;
      var zoomMax = clamp(numberOr(config.maxZoomIn, 400), 100, 10000) / 100;
      // The page's own graphs can have a button that goes to the home page, one that goes back
      // to the current page, and can start with the current page highlighted (see goToPage). A
      // directed graph's director decides such things.
      var showHomeButton = !directed && config.homeButton === true;
      var showLocateButton = !directed && config.locateButton === true;
      var focusCurrentPage = !directed && config.focusCurrent === true;
      // The home page's node ID, as the graph names pages ("index" for the site's home page).
      var homeId = typeof config.homePage === "string" ? config.homePage.trim() : "";
      homeId = simplifySlug(homeId.replace(/^\/+/, "").replace(/\.md$/i, ""));
      if (homeId === "") homeId = "index";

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
        config.showExternalLinks !== false
          ? getEmitted(externalLinksSlug, "external links")
          : Promise.resolve({});
      var linkImagesReady =
        config.showLinkImages !== false
          ? getEmitted(linkImagesSlug, "link images")
          : Promise.resolve({});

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

      // The tag toggle re-renders the page's own graphs, so a directed graph has none.
      var canToggleTags = !directed && !!config.showTags && config.tagToggle !== false;
      var hideTags = canToggleTags && hideTagsState;

      var externalRaw = (await externalReady) || {};
      var linkImagesRaw = (await linkImagesReady) || {};
      if (isStale()) return function () {};

      var fullModel = buildGraphModel({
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
      var simById = new Map();
      for (var si = 0; si < fullModel.nodes.length; si++) {
        simById.set(fullModel.nodes[si].id, fullModel.nodes[si]);
      }

      // The nodes in play: in the physics, the fit, hit tests and the frame. Null puts every node
      // in play, as it is without a director; a director can start with fewer and reveal more.
      var inPlay = null;
      if (Array.isArray(director.initial)) {
        inPlay = new Set(
          director.initial.filter(function (id) {
            return simById.has(id);
          }),
        );
      }
      // A director can hand over where nodes were (world coordinates), e.g. from an earlier render.
      if (director.positions) {
        for (var pid in director.positions) {
          var seeded = simById.get(pid);
          var at = director.positions[pid];
          if (seeded && at && isFinite(at[0]) && isFinite(at[1])) {
            seeded.x = at[0];
            seeded.y = at[1];
          }
        }
      }
      function isInPlay(id) {
        return inPlay === null || inPlay.has(id);
      }
      // The part of the model in play; the whole of it unless a director holds nodes back.
      function playModel() {
        if (inPlay === null) return fullModel;
        return {
          nodes: fullModel.nodes.filter(function (n) {
            return inPlay.has(n.id);
          }),
          links: fullModel.links.filter(function (l) {
            return inPlay.has(l.source.id) && inPlay.has(l.target.id);
          }),
          linkKeys: fullModel.linkKeys,
        };
      }

      // A director's `spacing` lays the graph out that many times its plain size (see `spacing`).
      var plainLinkDistance = Math.max(0, forceNumber("linkDistance"));
      var spacing = validScale(director.spacing);
      var baseLinkDistance = plainLinkDistance * spacing;
      var simulationForces = {
        centreStrength: sliderToStrength(forceNumber("centreForce")),
        chargeStrength: repelStrength(forceNumber("repelForce")),
        linkStrength: sliderToStrength(forceNumber("linkForce")),
        linkDistance: baseLinkDistance,
        lengthScale: spacing,
      };

      await fontReady;
      if (isStale()) return function () {};

      // --- 2. Render: everything is drawn into a single WebGL2 canvas. ---

      // The theme's colours: the scene's palette, and the accents nodes are coloured with
      // (`secondary`, `tertiary`). Read after the last wait, so a theme change can't slip in between
      // reading them and listening for it (see onThemeChange), and read again on every change.
      var palette = {};
      function readTheme() {
        var theme = getComputedStyle(document.documentElement);
        function themeColor(name, fallback) {
          return parseRgb(resolveColor(theme.getPropertyValue(name).trim(), fallback));
        }
        palette.secondary = themeColor("--secondary", "#c792ea");
        palette.tertiary = themeColor("--tertiary", "#82aaff");
        palette.gray = themeColor("--gray", "#6c6c6c");
        palette.lightgray = themeColor("--lightgray", "#d4d4d4");
        palette.dark = themeColor("--dark", "#1a1a1a");
        palette.light = themeColor("--light", "#f5f5f5");
      }
      readTheme();

      var width = graph.offsetWidth;
      // The size comes from the stylesheet or the width/height options; 250px only if the box has none.
      var height = graph.offsetHeight || 250;
      // Drawn at no more than MAX_DPR device pixels per CSS pixel: phones at 3x would shade 2.25
      // times the pixels of 2x for edges hardly anyone can tell apart.
      var dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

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
        canvas.remove();
        showMessage(graph, "The graph needs WebGL2, which this browser doesn't support.");
        return function () {};
      }
      sceneOptions.organic = sceneOptions.organic && renderer.organicSupported;
      // Its listener reaches this whole graph, so teardown takes it off (the button stays until
      // the container is next redrawn).
      var homeButton = null;
      var locateButton = null;
      if (showHomeButton || showLocateButton || canToggleTags) {
        var controls = document.createElement("div");
        controls.className = "graph-controls";
        graph.appendChild(controls);
        if (showHomeButton) {
          homeButton = graphButton(
            controls,
            "graph-home",
            homeIconSvg,
            "Go to the home page",
            goHome,
          );
        }
        if (showLocateButton) {
          locateButton = graphButton(
            controls,
            "graph-locate",
            locateIconSvg,
            "Go to the current page",
            goToCurrent,
          );
        }
        if (canToggleTags) addTagToggle(controls, hideTags);
      }

      var lensMode =
        display.lens === "focus" || display.lens === "scroll"
          ? display.lens
          : window.matchMedia && window.matchMedia("(pointer: coarse)").matches
            ? "scroll"
            : "focus";
      // Focus lens, with `clickToNavigate`: only a click highlights a node, as a selecting tap does on
      // the scroll lens (tapAction "select"). The mouse resting on a node highlights nothing. The first
      // click on a node highlights it, and a click on it again opens it; a click on one of its
      // highlighted neighbours highlights that one instead, and a click anywhere else only clears the
      // highlight, which otherwise stays wherever the mouse goes. Never with hover off, nor on a
      // directed graph, whose director reacts to the mouse hovering nodes.
      var clickSelects =
        !directed && enableHover && config.clickToNavigate === true && lensMode === "focus";
      // Whether resting the mouse on a node hovers it: the scroll lens hovers at its centre instead,
      // and with clickSelects only a click highlights.
      var mouseHovers = enableHover && lensMode === "focus" && !clickSelects;
      // How much the lens magnifies at its centre: the graph's `lensMagnification`, unless a
      // director has it magnify by another amount (see `magnify` in the handle).
      var baseMagnification = displayNumber("lensMagnification", 1, 16);
      var magnification = baseMagnification;
      var lensReach = displayNumber("lensReach", 0);
      var lensPull = displayNumber("lensPull", 0, 0.9);
      // The pull with the mouse right on the canvas edge, where it hands over to the lens.
      var edgePull = lensReach > 0 ? 1 - lensPull : 1;
      // Milliseconds the lens takes to blend between the pull outside and the lens inside.
      var lensTransition = displayNumber("lensTransition", 0);
      // Scroll lens: the least on-screen gap between the neighbours spread round the node in the
      // lens; 0 leaves them to the physics.
      var lensSpread = displayNumber("lensSpread", 0, 200);
      // The least room the fit leaves each node, in pixels (see leastScale): a graph that would be
      // drawn tighter overflows the canvas instead. 0 always fits.
      var nodeSpacing = displayNumber("nodeSpacing", 0, 1000);
      // Focus lens: pixels from the canvas edge at which the mouse starts moving the view over a
      // graph bigger than the canvas; 0 never moves it.
      var lensEdgePan = displayNumber("lensEdgePan", 0, 1000);
      // Hovering: the hover is kept while the mouse stays this close to a highlighted link, so it
      // can travel down the link to a neighbour, and the highlighted nodes move against the mouse
      // by `hoverShift` of the distance it moves across the graph.
      var hoverLinkSlack = displayNumber("hoverLinkSlack", 0);
      var hoverShift = displayNumber("hoverShift", 0, 4);
      // How strongly that shift favours moving the highlighted nodes away from the canvas edges
      // (shiftAlong): 0 not at all, 1 the default curve, higher sooner and harder.
      var hoverEdgeBias = displayNumber("hoverEdgeBias", 0, 8);
      // Milliseconds the hover highlight (and the dimming and labels that go with it) takes to fade
      // in or out; 0 switches at once.
      var hoverFade = displayNumber("hoverFade", 0);
      // Milliseconds a mouse has to stay on a node before it is highlighted; 0 highlights at once.
      var hoverDelay = displayNumber("hoverDelay", 0);
      // Scroll lens: how far the graph moves at the centre per pixel a finger drags it.
      var scrollSpeed = displayNumber("scrollSpeed", 0.1, 10);
      // While a node is hovered, the rest of the graph moves for `restHold` ms and the hovered
      // node's neighbourhood for `focusHold` ms, then each eases to a stop over `settleFade` ms.
      var restHold = Math.max(0, forceNumber("hoverRestHold"));
      var focusHold = Math.max(0, forceNumber("hoverFocusHold"));
      var settleFade = Math.max(0, forceNumber("hoverSettleFade"));
      // Each run of the physics (from whatever last set it going; see restartRun) is brought to a
      // stop `stopAfter` ms in, or once the energy of the hovered neighbourhood, or of the rest,
      // has fallen below `stopEnergy` of the most it has had in the run, each group on its own.
      var stopAfter = Math.max(0, forceNumber("stopAfter")) * 1000;
      var stopEnergy = clamp(forceNumber("stopEnergy"), 0, 100) / 100;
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
      // Nodes revealed during a hover are kept within this fraction of the way from the lens centre
      // to the canvas margin (see keepBox). Follows `magnification`.
      var keepFraction = focusKeepFraction(magnification, KEEP_SCALE);
      // Labels are drawn only while the mouse is over the canvas or a pointer is down on it, fading
      // over `lensTransition` ms. A screen that can't hover (touch only) has no mouse to wait for,
      // so it keeps them.
      var canHover = !(window.matchMedia && window.matchMedia("(hover: none)").matches);
      var mouseOver = false;
      var labelsShown = 0;

      // Every node gets a label and a render node up front, in play or not, so revealing one later
      // is only a matter of putting it in play.
      var atlas = buildLabelAtlas(
        fullModel.nodes.map(function (n) {
          return n.text;
        }),
        fontPx,
        bodyFont,
        dpr,
        renderer.maxTextureSize,
        labelScale(magnification * layoutNodeScale(2)),
        displayNumber("labelWidth", 0) * fontPx,
      );
      renderer.setLabelAtlas(atlas.canvas);

      // Gives render node `n` its colours from the theme: its own colour (see `tint`) as its stroke,
      // and as its fill unless it is hollow or shows an image, which are filled with the background.
      function paint(n) {
        var color = palette[n.tint];
        n.stroke = color;
        n.fill = n.hollow || n.imageLayer != null ? palette.light : color;
      }

      var allRenderNodes = [];
      var renderById = new Map();
      for (var i = 0; i < fullModel.nodes.length; i++) {
        var node = fullModel.nodes[i];
        // Pages are solid circles, tags hollow circles, and external links hollow diamonds.
        var hollow = node.tag || node.external;
        var renderNode = {
          sim: node,
          screen: { x: 0, y: 0, scale: 1, visibility: 0, labelRange: 1 },
          shape: node.external ? SHAPE_DIAMOND : SHAPE_DISC,
          // Which theme colour the node is (see paint): the current page and external links the
          // secondary colour, visited pages the tertiary, and the rest grey. A tag counts as visited
          // once its tag page has been, so until then it is grey like any other unvisited page.
          tint:
            node.id === slug || node.external
              ? "secondary"
              : visited.has(node.id)
                ? "tertiary"
                : "gray",
          hollow: hollow,
          fill: null,
          stroke: null,
          strokeFactor: hollow ? 0.25 : 0,
          label: atlas.rects[i],
          active: false,
          highlight: 0,
          labelPin: 0,
          // How far the node has faded in since it was revealed, 0 to 1 (see revealFade).
          reveal: 1,
        };
        paint(renderNode);
        allRenderNodes.push(renderNode);
        renderById.set(node.id, renderNode);
      }
      // Nodes that a link with an image inside points to are drawn as plain nodes until their image
      // loads; then each shows its image in its disc (or an external link's diamond), inside a ring
      // of its colour, with no label: a logo fitted whole inside the shape, a photo covering it. Each image gets its own layer of the renderer's image
      // array, drawn once when it loads and uploaded at most once a frame; an image that fails
      // leaves its node as it was. Beyond the layers the GPU has, nodes stay plain.
      var imageNodes = allRenderNodes
        .filter(function (n) {
          return !!n.sim.image;
        })
        .slice(0, renderer.maxImageLayers);
      // Images are drawn biggest at the lens centre, as labels are. Radii never change.
      var biggestImage = 0;
      for (var ib = 0; ib < imageNodes.length; ib++) {
        biggestImage = Math.max(biggestImage, imageNodes[ib].sim.radius);
      }
      var imageSize = imageLayerSize(
        biggestImage * magnification * layoutNodeScale(2),
        dpr,
        imageNodes.length,
      );
      var imageLayers = imageNodes.map(function () {
        return null;
      });
      var imagesStale = false;
      imageNodes.forEach(function (n, index) {
        loadImage(imageUrl(n.sim.image)).then(function (image) {
          if (stopAnimation || !image) return;
          var layer = renderImageLayer(image, imageSize, {
            shape: n.shape === SHAPE_DIAMOND ? "diamond" : "disc",
            ring: IMAGE_RING,
          });
          if (!layer) return;
          imageLayers[index] = layer;
          imagesStale = true;
          wake();
        });
      });

      function updateImages() {
        renderer.setImages(imageSize, imageLayers);
        imageNodes.forEach(function (n, index) {
          if (!imageLayers[index]) return;
          n.imageLayer = index;
          n.strokeFactor = IMAGE_RING;
          paint(n);
        });
      }

      // Radii never change, so the largest one is fixed too.
      // (Over every node, so the fit doesn't change as nodes are revealed.)
      var maxRadius = 0;
      for (var j = 0; j < fullModel.nodes.length; j++) {
        maxRadius = Math.max(maxRadius, fullModel.nodes[j].radius);
      }

      // Obsidian draws one line for a pair of notes that link to each other, but an arrow for each.
      var allRenderLinks = fullModel.links.map(function (link) {
        var hasReverse = fullModel.linkKeys.has(link.target.id + "\n" + link.source.id);
        return {
          source: renderById.get(link.source.id),
          target: renderById.get(link.target.id),
          drawLine: !(hasReverse && link.source.id.localeCompare(link.target.id) < 0),
          active: false,
          highlight: 0,
        };
      });

      // What is in play (see playModel) and its render nodes and links; redone as nodes are revealed.
      var model, nodes, renderNodes, renderLinks;
      function setPlay() {
        model = playModel();
        nodes = model.nodes;
        renderNodes = allRenderNodes.filter(function (n) {
          return isInPlay(n.sim.id);
        });
        renderLinks = allRenderLinks.filter(function (l) {
          return isInPlay(l.source.sim.id) && isInPlay(l.target.sim.id);
        });
      }
      // The physics over what is in play, its link force, the rest lengths that force is using (by
      // link index), and whether every one is the plain link distance, as it is with no pull.
      var simulation, linkSpring, restLengths, nextRestLengths, restAtBase;
      function startSimulation() {
        simulation = createSimulation(d3, model, simulationForces);
        // Ticks are driven from the animation loop below, so layout and drawing share one frame.
        simulation.stop();
        linkSpring = simulation.force("link");
        restLengths = model.links.map(function () {
          return baseLinkDistance;
        });
        nextRestLengths = restLengths.slice();
        restAtBase = true;
        // A new simulation holds nothing still: work the simulated window out afresh.
        simWindow = null;
        simWindowStale = true;
      }
      setPlay();
      startSimulation();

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
      // A director's `magnify` easing the magnification from one amount to another: how far it has
      // got, 0 to 1, over `ms` milliseconds. Null when the magnification is settled.
      var zoom = null;
      var inside = lensMode === "focus" ? 0 : 1;
      var insideTarget = inside;
      // Links near the lens get shorter rest lengths, more the closer the lens is to either end.
      var pullWeightMap = new Map();
      // Set whenever nodes or the lens may have moved, so the pull weights need recomputing.
      var pullStale = true;
      // Set when something other than the physics' own motion has moved the lens, the view or the
      // hovered group since the pull was last worked out: only then does a change in the pull wake
      // the physics (see updateLinkPull).
      var pullStirred = true;
      var fit = { k: 1, x: width / 2, y: height / 2 };
      var firstFrame = true;
      // Scroll lens: the world point at the centre. Null follows the middle of the graph, as the
      // focus lens shows it with the mouse at the centre, until the user drags or a node is hovered.
      var scrollFocus = null;
      var velocity = [0, 0];
      // Scroll lens: where the view is being eased to by stepView, `at()` being the world point to
      // bring to the centre. With tapAction "select", the tapped node, followed as the physics
      // moves it until the next touch (`hold`), or a tapped spot. A director's unfocus eases to the
      // middle of the graph as it grows, then lets the view follow the middle itself again
      // (`release`) instead of staying on an old intro-era world point. Null when not heading
      // anywhere.
      var panTarget = null;
      // Focus lens: the world point the view is centred on once the graph is bigger than the
      // canvas and the mouse has moved the view (edgePan). Null centres the view on the graph.
      var viewCentre = null;
      // Whether the last fit worked out was bigger than the canvas (see targetFit).
      var overflowing = false;
      // Zoom (see zoomOption): how many times bigger the graph is drawn than the fit (or the least
      // scale; see targetFit) alone would draw it, and where that is heading (eased there by
      // stepZoom). While `zoomAnchor` is set, its canvas point `screen` keeps showing its world
      // point `world`, so the graph zooms round the pointer (or between two pinching fingers).
      // `fitBase` is the scale of the fit before the zoom.
      var userZoom = 1;
      var zoomTarget = 1;
      var zoomAnchor = null;
      var fitBase = 1;
      // Two fingers pinching, the first being `pointer`: the second's pointer ID and where it is on
      // the canvas, how far apart the two and how big the zoom were at the start, and the world
      // point between them then, which stays between them.
      var pinch = null;
      // Focus lens: a node the view keeps centred on (see goToPage), as far as the graph allows,
      // until the view is moved or zoomed by hand or the highlight is let go of. Null: none.
      var viewFollow = null;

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

      /** Pixels kept clear inside the inset box for nodes drawn at layout scale `k`. */
      function fitPad(k) {
        return Math.min(maxRadius * layoutNodeScale(k), Math.min(width, height) / 8);
      }

      /** Layout scale that fits bounds `b` inside the inset box, less `pad` pixels on each side. */
      function fitInside(b, pad) {
        var inner = 2 * (lensInset + Math.min(pad, Math.min(width, height) / 8));
        var fitX = Math.max(width - inner, 1) / Math.max(b.maxX - b.minX, 1);
        var fitY = Math.max(height - inner, 1) / Math.max(b.maxY - b.minY, 1);
        return clamp(Math.min(fitX, fitY, 1) * scale, MIN_ZOOM, MAX_ZOOM);
      }

      /**
       * The least layout scale that leaves each node `nodeSpacing` pixels of room on average: the
       * side of the square each would get if the graph's bounds `b` were shared out evenly. The
       * physics keeps nodes about as far apart in a graph of any size, so a big graph scaled to
       * fit the canvas packs them ever tighter; drawn at this scale, it overflows the canvas
       * instead. 0 when there's no least scale.
       */
      function leastScale(b) {
        if (!(nodeSpacing > 0) || nodes.length < 2) return 0;
        var area = Math.max(b.maxX - b.minX, 1) * Math.max(b.maxY - b.minY, 1);
        var k = Math.min(nodeSpacing / Math.sqrt(area / nodes.length), 1) * scale;
        return clamp(k, MIN_ZOOM, MAX_ZOOM);
      }

      /**
       * How far the inset box reaches from the view's centre along an axis of the canvas `size`
       * pixels long, in world units at layout scale `k`.
       */
      function viewHalf(size, k) {
        return Math.max(size / 2 - lensInset - fitPad(k), 1) / k;
      }

      /**
       * Focus lens: one coordinate of the world point to centre the view on at layout scale `k`,
       * asked for at `c`, with the graph running from `lo` to `hi` on that axis and the canvas
       * `size` pixels across. A graph that fits on that axis is centred (`loose`: the view goes
       * no further than still shows all of it); otherwise the view goes no further than shows its
       * edge just inside the inset box.
       */
      function clampView(c, lo, hi, size, k, loose) {
        var half = viewHalf(size, k);
        if (hi - lo <= 2 * half) return loose ? clamp(c, hi - half, lo + half) : (lo + hi) / 2;
        return clamp(c, lo + half, hi - half);
      }

      /**
       * Focus lens: the world point to centre the view on at layout scale `k`, for bounds `b`
       * (`loose`: see clampView).
       */
      function viewCentreFor(b, k, loose) {
        if (!viewCentre) return [(b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2];
        return [
          clampView(viewCentre[0], b.minX, b.maxX, width, k, loose),
          clampView(viewCentre[1], b.minY, b.maxY, height, k, loose),
        ];
      }

      /** The world point at the middle of the canvas, through the fit (before the lens). */
      function fitCentre() {
        return [(width / 2 - fit.x) / fit.k, (height / 2 - fit.y) / fit.k];
      }

      // A director's `stableFit` keeps the canvas-sized box round the world origin in the fit, so a
      // small graph is drawn at its plain size round the centre and visibly moves about, rather
      // than being scaled up and re-centred on every step. A graph outgrowing the box fits as usual.
      var stableFit = !!director.stableFit;
      function withHomeBox(b) {
        var hw = Math.max(width / 2 - lensInset, 1);
        var hh = Math.max(height / 2 - lensInset, 1);
        return {
          minX: Math.min(isFinite(b.minX) ? b.minX : 0, -hw),
          minY: Math.min(isFinite(b.minY) ? b.minY : 0, -hh),
          maxX: Math.max(isFinite(b.maxX) ? b.maxX : 0, hw),
          maxY: Math.max(isFinite(b.maxY) ? b.maxY : 0, hh),
        };
      }

      // The fit for the nodes where they are now (their `bounds`, if already worked out), zoomed:
      // `k` is its scale, `base` the scale before the zoom. Sets `overflowing`.
      function targetFit(bounds) {
        var b = bounds || graphBounds();
        if (stableFit) b = withHomeBox(b);
        if (!isFinite(b.minX)) {
          overflowing = false;
          return { k: userZoom, base: 1, x: width / 2, y: height / 2 };
        }
        // The whole graph fits inside the inset box; the lens only rearranges it. Fit the node
        // centres first, then again leaving room for the nodes drawn at that size. The scroll lens
        // fits the same way, then puts its focus at the centre: until it's dragged, exactly what
        // the focus lens shows with the mouse in the middle.
        var k = fitInside(b, 0);
        k = fitInside(b, maxRadius * layoutNodeScale(k));
        var fitted = k;
        // Unless that would pack the nodes too tight: then the graph is drawn bigger than the
        // canvas, and the view shows part of it (moved by the mouse at an edge, or by dragging).
        k = Math.max(k, leastScale(b));
        // Zoomed in, the graph overflows the canvas too; zoomed out, it may fit after all.
        var drawn = zoomedScale(k);
        overflowing = drawn > fitted * (1 + 1e-6);
        var f = lensMode === "scroll" && scrollFocus ? scrollFocus : viewCentreFor(b, drawn);
        return { k: drawn, base: k, x: width / 2 - drawn * f[0], y: height / 2 - drawn * f[1] };
      }

      /** The scale the graph is drawn at for fit scale `base`, zoomed. */
      function zoomedScale(base) {
        return clamp(base * userZoom, MIN_ZOOM, MAX_ZOOM);
      }

      /**
       * Eases the zoom towards its target, by the same fraction of the way at any frame rate; true
       * if it changed. The anchor is let go of once there, unless fingers are still pinching.
       */
      function stepZoom(dt) {
        if (userZoom === zoomTarget) {
          if (!pinch) zoomAnchor = null;
          return false;
        }
        var e = firstFrame ? 1 : easeFactor(ZOOM_EASE, dt);
        var next = Math.exp(lerp(Math.log(userZoom), Math.log(zoomTarget), e));
        if (Math.abs(next / zoomTarget - 1) < 1e-3) next = zoomTarget;
        userZoom = next;
        return true;
      }

      /**
       * The world point to centre the view on at scale `k` so the zoom anchor's canvas point shows
       * its world point. Exact through the lens: the lens maps the canvas point to the same point
       * of the fitted layout whatever the fit is.
       */
      function anchoredCentre(k) {
        var u = unproject(lens, zoomAnchor.screen[0], zoomAnchor.screen[1]);
        return [
          zoomAnchor.world[0] + (width / 2 - u[0]) / k,
          zoomAnchor.world[1] + (height / 2 - u[1]) / k,
        ];
      }

      /**
       * Zooms towards `z` times the fitted size (clamped to the zoom limits), round canvas point
       * `p`: the graph point under it stays there. Without `p`, round the view's centre.
       */
      function zoomTo(z, p) {
        zoomTarget = clamp(z, zoomMin, zoomMax);
        zoomAnchor = null;
        if (p) {
          var w = screenToWorld(p[0], p[1]);
          if (isFinite(w[0]) && isFinite(w[1])) zoomAnchor = { screen: p, world: w };
        }
        // Zooming by hand takes the view over from anything easing it elsewhere.
        if (zoomAnchor) {
          viewFollow = null;
          panTarget = null;
        }
        invalidate();
      }

      /**
       * How hard the mouse at `p` pixels along an axis `size` pixels long pushes the view along it:
       * nothing outside `zone` pixels from either end, rising smoothly to 1 (or -1 at the start)
       * at the end itself.
       */
      function edgeAxis(p, size, zone) {
        if (p < zone) return -smoothstep(0, 1, (zone - p) / zone);
        if (p > size - zone) return smoothstep(0, 1, (p - (size - zone)) / zone);
        return 0;
      }

      /**
       * Whether the graph, with bounds `b`, reaches past the view: it is bigger than the canvas,
       * or, while the view is `held` (see stepView), part of it has spread out of sight.
       */
      function viewOverflows(held, b) {
        if (overflowing) return true;
        if (!held || !(fit.k > 0) || !isFinite(b.minX)) return false;
        var c = fitCentre();
        var hx = viewHalf(width, fit.k);
        var hy = viewHalf(height, fit.k);
        return b.minX < c[0] - hx || b.maxX > c[0] + hx || b.minY < c[1] - hy || b.maxY > c[1] + hy;
      }

      /**
       * Focus lens: moves the view over a graph with bounds `b` reaching past the canvas (see
       * viewOverflows) towards a mouse resting within `lensEdgePan` pixels of an edge, faster the
       * nearer the edge, for `dt` milliseconds, as far as the graph goes. True if the view centre
       * moved.
       */
      function edgePan(dt, held, b) {
        if (!(lensEdgePan > 0) || !mousePoint || !mouseOver || lensOutside) return false;
        var zone = Math.min(lensEdgePan, Math.min(width, height) / 3);
        var ux = edgeAxis(mousePoint[0], width, zone);
        var uy = edgeAxis(mousePoint[1], height, zone);
        if ((ux === 0 && uy === 0) || !viewOverflows(held, b)) return false;
        var step = (EDGE_PAN_SPEED * Math.min(width, height) * dt) / 1000 / Math.max(fit.k, 1e-9);
        var from = viewCentre || fitCentre();
        var next = [
          clampView(from[0] + ux * step, b.minX, b.maxX, width, fit.k, held),
          clampView(from[1] + uy * step, b.minY, b.maxY, height, fit.k, held),
        ];
        viewCentre = next;
        var moved = Math.abs(next[0] - from[0]) + Math.abs(next[1] - from[1]) > 1e-9;
        // Moving the view by hand stops it following a node.
        if (moved) viewFollow = null;
        return moved;
      }

      /** Focus lens: centres the view on the node it follows (see goToPage); true if there is one. */
      function followView() {
        if (!viewFollow || !placed(viewFollow)) return false;
        viewCentre = [viewFollow.x, viewFollow.y];
        return true;
      }

      /** Eases the fit and the lens towards their targets; true if anything moved. */
      function stepView(dt) {
        // Easing is per 60 fps frame, so the lens feels the same at any frame rate.
        var e = firstFrame ? 1 : easeFactor(lensEase, dt);
        // Crossing the edge plays a fixed-length transition rather than chasing the mouse, so the
        // pull outside always turns into the lens inside (and back) at the same pace. Labels fade
        // in and out at the same pace.
        var step = firstFrame ? 1 : dt / lensTransition;
        var moved = false;
        var ease = 0.15;
        if (zoom) {
          zoom.t = firstFrame ? 1 : approach(zoom.t, 1, dt / zoom.ms);
          setMagnification(lerp(zoom.from, zoom.to, smoothstep(0, 1, zoom.t)));
          if (zoom.t >= 1) {
            zoom = null;
            // Neighbours spread by the scroll lens are spaced for the magnification.
            if (spread) respread();
          }
          moved = true;
          pullStirred = true;
        }
        var zoomed = stepZoom(dt);
        if (zoomed) {
          moved = true;
          pullStirred = true;
        }
        if (firstFrame) {
          followView();
          var first = targetFit();
          setFit(first.k, first.x, first.y);
          fitBase = first.base;
          moved = true;
          pullStirred = true;
        } else if (lensMode === "scroll") {
          // A selecting tap eases its target to the centre, and keeps a node there while the
          // physics moves it; the next touch lets go.
          if (panTarget && !pointer) {
            var from = scrollFocus || defaultScrollFocus();
            var to = clampFocus(panTarget.at());
            var fx = lerp(from[0], to[0], e);
            var fy = lerp(from[1], to[1], e);
            scrollFocus = [fx, fy];
            // Easing there is the tap's doing; keeping a node there once reached, the physics'.
            if (!panTarget.reached) pullStirred = true;
            if (Math.hypot(to[0] - fx, to[1] - fy) * fit.k * magnification < 0.5) {
              // Reached: a node is followed until the next touch.
              scrollFocus = panTarget.release ? null : to;
              if (!panTarget.hold) panTarget = null;
              else panTarget.reached = true;
            }
          }
          // The scale follows the fit, but not while a node is highlighted, as on the focus lens,
          // so its neighbourhood gathering round it doesn't zoom the graph out; nor while
          // neighbours are spread, whose rings, sized in layout pixels, would zoom the graph out
          // and themselves further apart without end. The centre tracks the focus exactly, so
          // dragging never lags.
          var kb = spread || physicsHovered() ? fitBase : lerp(fitBase, targetFit().base, ease);
          fitBase = kb;
          var ks = zoomedScale(kb);
          // Zooming round a point (the fingers pinching) moves the focus to keep it there.
          if (zoomAnchor) scrollFocus = clampFocus(anchoredCentre(ks));
          var f = scrollFocus || defaultScrollFocus();
          if (setFit(ks, width / 2 - ks * f[0], height / 2 - ks * f[1])) moved = true;
        } else {
          // Hold the fit's scale while dragging or hovering, so focus forces don't zoom the node
          // back out. Not while a director has the lens act as if the mouse were outside the
          // canvas, where nothing would be hovered to hold it: the whole graph stays fitted.
          var held = dragged || (physicsHovered() && !lensOutside);
          // Nothing moves the nodes while the view steps, so their bounds hold for all of it.
          var bounds = graphBounds();
          // The mouse resting near an edge moves the view over a graph bigger than the canvas, or
          // to neighbours out of sight while held, even while hovering or dragging (a dragged node
          // goes along, as it is held under the pointer). The view follows it exactly, so it never
          // lags behind the mouse.
          var panned = edgePan(dt, held, bounds);
          if (panned) pullStirred = true;
          // A followed node (the home button's) moves the view even while its scale is held.
          var following = followView();
          var target = targetFit(bounds);
          var kf = held ? fitBase : lerp(fitBase, target.base, ease);
          fitBase = kf;
          var k = zoomedScale(kf);
          // Zooming round the mouse moves the view to keep the point under it there.
          if (zoomAnchor) viewCentre = anchoredCentre(k);
          // Held, the view stays where it is unless moved, zoomed or following a node.
          if (!held || panned || zoomed || zoomAnchor || following) {
            if (viewCentre) {
              // Exactly where the mouse moved or zoomed it, so neither lags; otherwise eased, as
              // the graph's bounds change under it or towards a followed node.
              var vc = viewCentreFor(bounds, k, held);
              var vx = width / 2 - k * vc[0];
              var vy = height / 2 - k * vc[1];
              var exact = (held && !following) || panned || zoomAnchor;
              if (
                exact ? setFit(k, vx, vy) : setFit(k, lerp(fit.x, vx, ease), lerp(fit.y, vy, ease))
              ) {
                moved = true;
              }
            } else if (setFit(k, lerp(fit.x, target.x, ease), lerp(fit.y, target.y, ease))) {
              moved = true;
            }
          }
        }

        if (lensMode === "focus") {
          var c = clampCentre(lens, lensTarget[0], lensTarget[1]);
          var ec = dragged ? 1 : e;
          var lx = lerp(lens.cx, c[0], ec);
          var ly = lerp(lens.cy, c[1], ec);
          var pm = lerp(lens.magnification, pullTarget, e);
          // With the lens inside fully in effect, the pull isn't seen: it moves to its target at
          // once, so it never shows on its way there once the lens inside fades out.
          if (Math.abs(pm - pullTarget) < 1e-3 || inside >= 1) pm = pullTarget;
          var ni = approach(inside, insideTarget, step);
          if (
            Math.abs(lx - lens.cx) > 0.01 ||
            Math.abs(ly - lens.cy) > 0.01 ||
            ni !== inside ||
            pm !== lens.magnification
          ) {
            moved = true;
            pullStirred = true;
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

      /** Sets how much the lens magnifies at its centre (the lens inside, for the focus lens). */
      function setMagnification(m) {
        magnification = m;
        keepFraction = focusKeepFraction(m, KEEP_SCALE);
        if (lens.mix) lens.mix.magnification = m;
        else lens.magnification = m;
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
       * Scroll lens: moves the graph by a screen-space delta, `scrollSpeed` times as far at the
       * centre, as far as the edge of the graph reaching the centre. A fling stops against that
       * edge.
       */
      function panBy(dx, dy) {
        if (!scrollFocus) scrollFocus = defaultScrollFocus();
        var perPixel = scrollSpeed / (fit.k * magnification);
        var next = [scrollFocus[0] - dx * perPixel, scrollFocus[1] - dy * perPixel];
        scrollFocus = clampFocus(next);
        pullStirred = true;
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
      // Hover changes the director has yet to hear about (node IDs, null for none), oldest first.
      var hoverEvents = [];
      // Whether the frame needs drawing again. Set it with invalidate, which also wakes the frame
      // loop if it is asleep.
      var dirty = true;
      var pointer = null;
      // The node being dragged with the focus lens.
      var dragged = null;
      // Scroll lens: the centre of the canvas works as a mouse resting there, hovering whatever the
      // graph brings under it, from the first touch on (a resting mouse doesn't start a hover
      // either). Never with hover off, nor with tapAction "select", where only a tap highlights a
      // node.
      var centreHover = false;
      // Whether the hovered node was set by a director's focus, which holds it, whatever is under
      // the resting mouse or the lens centre (and on the scroll lens, at the centre). A touch
      // lets go of it. So does the mouse, on the focus lens, once it moves onto the node or a
      // neighbour (handing the hover to the one under it) or presses anywhere (a press off the
      // highlighted nodes clearing the highlight); with clickSelects, only the press.
      var heldFocus = false;
      // The node syncPhysics last pinned.
      var pinned = null;
      // The hovered node and its direct neighbours, from applyHover; empty when nothing is hovered.
      var activeIds = new Set();
      // Scroll lens: how the hovered node's neighbours are spread round it: each one's place
      // (ringSlots) and the rings' radii in layout pixels, and in world units as the fit was when it
      // was planned (the fit's scale is held while they are spread, so that stays true).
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
      // Mouse hovering waits `hoverDelay` ms on a node before highlighting it (see hoverAt): the
      // node it is waiting on (null: none), since when, the timer that wakes the frame loop to
      // look again once the wait is up, and the node's sim node if the wait pinned it.
      var pendingHoverId = null;
      var pendingHoverSince = 0;
      var pendingHoverTimer = 0;
      var pendingHoverHeld = null;
      renderer.onRestored = invalidate;

      // The RenderNode being hovered, or null.
      function hoveredNode() {
        return hoveredNodeId !== null ? renderById.get(hoveredNodeId) || null : null;
      }

      // The hovered RenderNode as the physics sees it. A director's focus held before the first
      // layout has cooled (the graph opening on the current page) is only highlighted until then:
      // the layout forms as one, so the neighbourhood has found its place before it is pinned and
      // simulated apart from the rest, and the opening layout isn't brought to a stop half formed.
      function physicsHovered() {
        return heldFocus && !layoutSettled ? null : hoveredNode();
      }

      // What syncPhysics last simulated as hovered (see physicsHovered).
      var syncedHover = null;
      // IDs of nodes revealed during the current hover (see updateKeepBox).
      var revealedInHover = new Set();

      // Hands the physics what it simulates as hovered, once that has changed without a hover
      // changing: the group gathers round where its node is now, and settles from now.
      function catchUpHover() {
        var hovered = physicsHovered();
        if (hovered === syncedHover) return;
        focusPoint =
          hovered && isFinite(hovered.sim.x) && isFinite(hovered.sim.y)
            ? [hovered.sim.x, hovered.sim.y]
            : null;
        respread();
        syncPhysics();
        warm(0.2);
        invalidate();
      }

      // Lets go of a held focus: the highlighted node stays hovered (until something else is).
      function releaseFocus() {
        if (!heldFocus) return;
        heldFocus = false;
        viewFollow = null;
        catchUpHover();
      }

      // Wakes the physics to at least `alpha`. Waking it starts a new run (see restartRun).
      function warm(alpha) {
        if (simulation.alpha() < alpha) {
          simulation.alpha(alpha);
          restartRun();
        }
      }

      // A run of the physics: from whatever last set it going (the graph loading, a hover beginning
      // or ending, a drag moving a node, nodes coming into play, the physics being woken) until it
      // is brought to a stop `stopAfter` ms in, or once its energy has fallen below `stopEnergy` of
      // its peak. When it began (performance.now() time; a hover or drag also settles from then,
      // see hoverRestHold and hoverFocusHold), the peak energy so far of the hovered neighbourhood
      // [0] and of the rest [1], and when each fell below `stopEnergy` of it (Infinity: not yet).
      // During a hover or drag the physics is kept warmer than any later waking raises it to, so
      // only syncPhysics (the hover or drag changing) or a drag moving its node starts a new run.
      var runStart = performance.now();
      var runPeak = [0, 0];
      var runLow = [Infinity, Infinity];
      function restartRun() {
        runStart = performance.now();
        runPeak = [0, 0];
        runLow = [Infinity, Infinity];
      }

      // How much of its motion group `g` (0: the hovered neighbourhood, 1: the rest) keeps at time
      // `now`, as stopAfter and stopEnergy have it: all of it, easing down to none over
      // `settleFade` ms, ending at `stopAfter` and starting as its energy falls low (until then
      // `runLow` is Infinity, so all of it).
      function runFactor(g, now) {
        var fade = Math.min(settleFade, stopAfter);
        var timed = stopAfter > 0 ? settleFactor(now - runStart, stopAfter - fade, fade) : 1;
        return Math.min(timed, settleFactor(now - runLow[g], 0, settleFade));
      }

      // After a step of the physics: each group's energy, its peak, and whether it has fallen low.
      function measureRun(now) {
        if (!(stopEnergy > 0)) return;
        var grouped = !!(physicsHovered() || dragged);
        var ids = grouped ? activeIds : null;
        var energy = [0, 0];
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          var v = (n.vx || 0) * (n.vx || 0) + (n.vy || 0) * (n.vy || 0);
          if (isFinite(v)) energy[ids && ids.has(n.id) ? 0 : 1] += v;
        }
        for (var g = 0; g < 2; g++) {
          if (energy[g] > runPeak[g]) runPeak[g] = energy[g];
          else if (runLow[g] === Infinity && energy[g] < stopEnergy * runPeak[g]) runLow[g] = now;
        }
      }

      // Pins the dragged node, or else the hovered one, and keeps the physics warm while either
      // lasts: like Obsidian, a held node reheats it less than full strength. Either way the
      // hovered group gathers around `focusPoint`. A hover simulates that group apart from the
      // rest; a drag keeps every force acting across the whole graph, so links stay springs and
      // pull the rest of the graph along after the group. Call after changing `dragged`,
      // `hoveredNodeId` or `focusPoint`.
      function syncPhysics() {
        var hovered = physicsHovered();
        if (hovered !== syncedHover) revealedInHover.clear();
        syncedHover = hovered;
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
        simulation.isolate(hovered || dragged ? activeIds : new Set(), !dragged);
        simulation.focusCentre(hovered || dragged ? focusPoint : null);
        simulation.alphaTarget(dragged ? 0.3 : hovered ? 0.18 : 0);
        restartRun();
        // The neighbourhood that has to keep moving may have changed.
        simWindowStale = true;
      }

      function cancelPendingHover() {
        pendingHoverId = null;
        if (pendingHoverTimer) {
          clearTimeout(pendingHoverTimer);
          pendingHoverTimer = 0;
        }
        // A node that is hovered or dragged by now keeps the pin that gave it.
        var held = pendingHoverHeld;
        pendingHoverHeld = null;
        if (held && held !== pinned && held !== dragged && held !== followHeld) {
          held.fx = null;
          held.fy = null;
        }
      }

      // A mouse is over node `id` now (null: none): hovers it once the mouse has stayed on it for
      // `hoverDelay` ms. Every node waits, highlighted (the hovered node's neighbours) or not, and
      // whatever is highlighted stays so while the mouse waits on another node. Staying on the
      // hovered node keeps it, and leaving every node takes effect at once. Call it again as the
      // mouse or the nodes move, so the wait starts over on another node.
      function hoverAt(id) {
        if (id === null || id === hoveredNodeId || hoverDelay <= 0) {
          var waited = pendingHoverId !== null;
          updateHoverInfo(id);
          // The node waited on showed the pointer (clicking opens it): put back the cursor for
          // what is highlighted, as updateHoverInfo does only when the hover changes.
          if (waited) canvas.style.cursor = cursorFor(hoveredNode());
          return;
        }
        var now = performance.now();
        if (id !== pendingHoverId) {
          cancelPendingHover();
          pendingHoverId = id;
          pendingHoverSince = now;
          var waitedOn = renderById.get(id) || null;
          canvas.style.cursor = cursorFor(waitedOn);
          // The node holds still under the mouse while it waits, as it will once hovered, so a
          // graph still moving (from an earlier hover, say) doesn't carry it away first.
          if (waitedOn && waitedOn.sim.fx == null) {
            pendingHoverHeld = waitedOn.sim;
            pendingHoverHeld.fx = pendingHoverHeld.x;
            pendingHoverHeld.fy = pendingHoverHeld.y;
          }
        }
        var wait = pendingHoverSince + hoverDelay - now;
        if (wait <= 0) {
          updateHoverInfo(id);
          return;
        }
        // The frame loop may be asleep by then, with nothing else moving.
        if (!pendingHoverTimer) {
          pendingHoverTimer = setTimeout(function () {
            pendingHoverTimer = 0;
            invalidate();
          }, wait);
        }
      }

      function updateHoverInfo(newHoveredId) {
        // Whatever sets the hover settles any wait for a mouse hover too.
        cancelPendingHover();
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
        respread();
        syncPhysics();
        warm(0.2);
        if (lensMode === "focus") canvas.style.cursor = cursorFor(hoveredNode());
        invalidate();
        // Told at the start of the next frame, so a director revealing nodes in response never
        // changes what is in play halfway through drawing one.
        if (typeof director.onHover === "function") hoverEvents.push(newHoveredId);
      }

      // Moves the highlighted nodes as one, against the mouse moving from screen point `from` to
      // `to`: by hoverShift times how far the graph point under the mouse moved, through the lens
      // as it is now. Moving along a highlighted link keeps the link under the mouse and brings
      // the neighbour at its end in. Works whether or not the physics has stopped. A mouse moving
      // towards the canvas centre shifts them less than one moving away from it: by as much near
      // the centre, by less and less towards the edges, and not at all at an edge (shiftAlong,
      // on each axis), so near an edge they move inwards and are never pushed out against it.
      function shiftFocus(from, to) {
        var midX = width / 2;
        var midY = height / 2;
        var mx = shiftAlong(to[0] - from[0], (from[0] + to[0]) / 2 - midX, midX, hoverEdgeBias);
        var my = shiftAlong(to[1] - from[1], (from[1] + to[1]) / 2 - midY, midY, hoverEdgeBias);
        if (mx === 0 && my === 0) return;
        var a = screenToWorld(from[0], from[1]);
        var b = screenToWorld(from[0] + mx, from[1] + my);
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
        if (focusPoint) {
          focusPoint = [focusPoint[0] + dx, focusPoint[1] + dy];
          simulation.focusCentre(focusPoint);
        }
        pullStale = true;
        pullStirred = true;
        invalidate();
      }

      // Whether clicking node `id` opens it; a director can say no.
      function canOpen(id) {
        return !(typeof director.canOpen === "function" && !director.canOpen(id));
      }

      // The cursor over render node `n` (or nothing): a pointer only if clicking opens it.
      function cursorFor(n) {
        return n && canOpen(n.sim.id) ? "pointer" : "";
      }

      function openNode(n) {
        if (!canOpen(n.id)) return;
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

      // Whether a press or tap on `hit` (null: empty space) is off the highlight: a node is
      // highlighted, and `hit` is neither it nor one of its highlighted neighbours.
      function offHighlight(hit) {
        return hoveredNodeId !== null && !(hit && activeIds.has(hit.sim.id));
      }

      function capturePointer(id) {
        if (!canvas.setPointerCapture) return;
        try {
          canvas.setPointerCapture(id);
        } catch (_) {
          // Synthetic pointers can't be captured.
        }
      }

      function onPointerDown(event) {
        if (pointer && event.pointerId !== pointer.id) {
          // A second finger starts a pinch.
          if (event.pointerType === "touch") startPinch(event);
          return;
        }
        if (pointer || (event.pointerType === "mouse" && event.button !== 0)) return;
        // A pointer on the canvas moves the lens or the graph, even when nothing needs drawing yet.
        wake();
        var p = localPoint(event);
        mousePoint = p;
        if (event.pointerType !== "touch") mouseOver = true;
        var hit = pickNode(p);
        // Focus lens, mouse: while a node is highlighted, a press anywhere but on a highlighted
        // node (empty space, or a node that isn't highlighted) only clears the highlight. It
        // neither highlights, drags nor opens the node under it. With clickSelects, a finger's too.
        var clearsOnly =
          lensMode === "focus" &&
          (event.pointerType !== "touch" || clickSelects) &&
          offHighlight(hit);
        // Also stops the view following the node held (see goToPage).
        releaseFocus();
        pointer = {
          id: event.pointerId,
          start: p,
          last: p,
          lastTime: event.timeStamp,
          startTime: event.timeStamp,
          moved: false,
          // Scroll lens: whether this touch stops the graph gliding after a fling, and so is no tap.
          stopsFling: lensMode === "scroll" && Math.hypot(velocity[0], velocity[1]) > FLING_STOP,
          clearsOnly: clearsOnly,
        };
        velocity = [0, 0];
        capturePointer(event.pointerId);
        if (lensMode === "focus") {
          lensTarget = p;
          if (!lensOutside) {
            insideTarget = 1;
            pullTarget = edgePull;
          }
          if (clearsOnly) {
            updateHoverInfo(null);
          } else {
            if (hit && enableDrag && event.pointerType === "mouse") {
              dragged = hit.sim;
              syncPhysics();
              warm(0.3);
            }
            // With hover off, a press highlights nothing, unless it starts dragging the node. With
            // clickSelects, a press on a node other than the highlighted one highlights it, and so
            // doesn't open it when let go (see onPointerUp).
            if (clickSelects && hit && hit.sim.id !== hoveredNodeId) pointer.selects = true;
            if (enableHover || dragged) updateHoverInfo(hit ? hit.sim.id : null);
          }
        } else {
          // Scroll lens: a touch lets go of where a tap was taking the view, and (with hover on,
          // unless taps select) wakes the hover at the centre.
          panTarget = null;
          if (enableHover && !tapSelects) centreHover = true;
          invalidate();
        }
      }

      function onPointerMove(event) {
        if (pinching(event)) {
          movePinch(event);
          return;
        }
        wake();
        var p = localPoint(event);
        var previous = mousePoint;
        mousePoint = p;
        if (!pointer || event.pointerId !== pointer.id) {
          // Plain hovering; the focus lens follows the mouse from onWindowPointerMove.
          if (event.pointerType === "touch") return;
          if (!mouseOver) invalidate();
          mouseOver = true;
          // A director's focus is kept until the mouse moves onto the node or a neighbour (with
          // clickSelects, until a click).
          var released = false;
          if (heldFocus && lensMode === "focus" && !clickSelects) {
            var over = pickNode(p);
            if (!over || !activeIds.has(over.sim.id)) {
              canvas.style.cursor = cursorFor(over);
              return;
            }
            releaseFocus();
            released = true;
            if (!mouseHovers) updateHoverInfo(null);
          }
          if (!mouseHovers) {
            // Still show that nodes are clickable, without any hover effect. The scroll lens
            // hovers at the centre, not under the mouse, and with clickSelects a click highlights.
            canvas.style.cursor = cursorFor(pickNode(p));
            return;
          }
          var before = hoveredNodeId;
          hoverAt(hoverIdAt(p));
          // Not when the mouse has only just reached a held focus, from wherever it was.
          if (previous && !released && hoveredNodeId !== null && hoveredNodeId === before) {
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
        } else if (pointer.moved) {
          // Scroll lens: touch and drag scrolls the graph under the lens, on every graph. (The
          // `drag` option is about moving nodes with a mouse, and doesn't apply here.)
          panBy(dx, dy);
          // Smoothed pointer velocity, in pixels per millisecond, for the fling.
          velocity = [0.7 * velocity[0] + (0.3 * dx) / dt, 0.7 * velocity[1] + (0.3 * dy) / dt];
        }
        invalidate();
      }

      function onPointerUp(event) {
        if (pinching(event)) {
          endPinch(event);
          return;
        }
        if (!pointer || event.pointerId !== pointer.id) return;
        wake();
        var p = localPoint(event);
        var tap =
          !pointer.moved &&
          !pointer.stopsFling &&
          !pointer.clearsOnly &&
          event.timeStamp - pointer.startTime < 500;
        // With clickSelects, whether the press highlighted the node under it, rather than finding it
        // highlighted already.
        var selected = !!pointer.selects;
        // A pause before letting go cancels the fling.
        if (event.timeStamp - pointer.lastTime > 80) velocity = [0, 0];
        // Letting go of a dragged node hands it back to the physics. Anything else leaves the
        // physics settling as it was, so a tap on empty space doesn't stir the graph.
        if (dragged) {
          dragged = null;
          syncPhysics();
        }
        pointer = null;
        // A finger has no hover, so the focus lens lets go when it lifts.
        if (lensMode === "focus" && event.pointerType !== "mouse") {
          insideTarget = 0;
          pullTarget = 1;
        }
        if (event.type === "pointerup" && tap) {
          var hit = pickNode(p);
          if (lensMode === "scroll" && tapSelects) {
            if (hit && hit.sim.id === hoveredNodeId) {
              // The second tap on a selected node opens it.
              openNode(hit.sim);
            } else if (offHighlight(hit)) {
              // A tap off the selection and its highlighted neighbours only clears it: it neither
              // selects the node under it nor moves the view (the touch already let go of
              // following the selected node). A highlighted neighbour is selected as usual.
              updateHoverInfo(null);
            } else if (hit) {
              // The first tap selects a node: it is highlighted and eased into the lens.
              updateHoverInfo(hit.sim.id);
              var tapped = hit.sim;
              panTarget = {
                at: function () {
                  return [tapped.x, tapped.y];
                },
                hold: true,
              };
            } else {
              // A tap on empty space clears the selection and brings that spot in.
              updateHoverInfo(null);
              var w = screenToWorld(p[0], p[1]);
              if (isFinite(w[0]) && isFinite(w[1])) {
                panTarget = {
                  at: function () {
                    return w;
                  },
                };
              }
            }
            if (panTarget) velocity = [0, 0];
          } else if (hit && !(clickSelects && (selected || hit.sim.id !== hoveredNodeId))) {
            // Otherwise a tap (or click) opens the node under it, and does nothing else: the
            // scroll lens is moved around by touch and drag. With clickSelects, only a click on
            // the node that was already highlighted opens it.
            openNode(hit.sim);
          }
        }
        // The scroll lens's centre keeps its hover after the finger lifts, and a selection stays
        // until the next tap, as a click's does on the focus lens with clickSelects. Otherwise a
        // finger on the focus lens, or a node dragged with hover off, lets go of its highlight.
        if (
          lensMode !== "scroll" &&
          !clickSelects &&
          (event.pointerType === "touch" || !enableHover)
        ) {
          updateHoverInfo(null);
        }
        // Without hover, a mouse still resting on a node keeps the pointer cursor.
        if (!mouseHovers && event.pointerType !== "touch") {
          var under = cursorFor(pickNode(p));
          if (under) canvas.style.cursor = under;
        }
        invalidate();
      }

      // Two fingers on the canvas zoom the graph (with `zoom`), keeping the graph point that was
      // between them there, so pinching also drags the graph along. Never a tap.
      function startPinch(event) {
        if (!zoomEnabled || pinch || dragged) return;
        var at = localPoint(event);
        var mid = midpoint(pointer.last, at);
        var world = screenToWorld(mid[0], mid[1]);
        if (!isFinite(world[0]) || !isFinite(world[1])) return;
        wake();
        pinch = {
          id: event.pointerId,
          at: at,
          d0: Math.max(pinchSpan(at), 1),
          z0: userZoom,
          world: world,
        };
        pointer.moved = true;
        velocity = [0, 0];
        // Pinching takes the view over from anything easing it elsewhere.
        panTarget = null;
        viewFollow = null;
        capturePointer(event.pointerId);
        applyPinch();
      }

      function midpoint(a, b) {
        return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      }

      // Whether `event` comes from one of the fingers pinching.
      function pinching(event) {
        return !!pinch && (event.pointerId === pointer.id || event.pointerId === pinch.id);
      }

      // How far apart the first finger and the second (at `at`) are.
      function pinchSpan(at) {
        return Math.hypot(at[0] - pointer.last[0], at[1] - pointer.last[1]);
      }

      function movePinch(event) {
        var p = localPoint(event);
        if (event.pointerId === pinch.id) {
          pinch.at = p;
        } else {
          // The first finger's moves are its own, so it carries on smoothly once the other lifts.
          pointer.last = p;
          pointer.lastTime = event.timeStamp;
        }
        applyPinch();
      }

      // Zooms by how far the fingers have spread, round the point between them.
      function applyPinch() {
        var span = pinchSpan(pinch.at);
        userZoom = zoomTarget = clamp((pinch.z0 * span) / pinch.d0, zoomMin, zoomMax);
        zoomAnchor = { screen: midpoint(pointer.last, pinch.at), world: pinch.world };
        pullStirred = true;
        invalidate();
      }

      // One of the pinching fingers lifted: the other one goes on dragging the graph, from where
      // it is, without a fling or a tap (the pointer has `moved`).
      function endPinch(event) {
        if (event.pointerId === pointer.id) {
          pointer.id = pinch.id;
          pointer.start = pointer.last = pinch.at;
          pointer.startTime = pointer.lastTime = event.timeStamp;
        }
        pinch = null;
        zoomAnchor = null;
        velocity = [0, 0];
        invalidate();
      }

      // The mouse wheel, or a trackpad pinch (a wheel with ctrlKey), zooms round the pointer, as
      // fast as d3-zoom does. Listened for only while the graph can zoom (see allowZoom).
      function onWheel(event) {
        event.preventDefault();
        var unit = event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 0.002;
        var delta = -event.deltaY * unit * (event.ctrlKey ? 10 : 1);
        if (!isFinite(delta) || delta === 0) return;
        zoomTo(zoomTarget * Math.pow(2, delta), localPoint(event));
      }

      function onPointerLeave(event) {
        if (pointer || event.pointerType === "touch") return;
        mousePoint = null;
        mouseOver = false;
        invalidate();
        if (lensMode === "scroll") canvas.style.cursor = "";
        else if (!heldFocus && !clickSelects) hoverAt(null);
      }

      // The focus lens watches the mouse across the whole page, so it can start working before
      // the mouse reaches the graph.
      function onWindowPointerMove(event) {
        if (lensMode !== "focus" || event.pointerType === "touch") return;
        if (pointer && event.pointerId === pointer.id) return;
        lastClient = [event.clientX, event.clientY];
        overControls =
          !!controls && event.target instanceof Node && controls.contains(event.target);
        aimLens();
      }

      // Whether the mouse is over the graph's buttons (`.graph-controls`), which sit on the canvas.
      var overControls = false;

      // Aims the focus lens at where the mouse last was on the page. Approaching from outside: a
      // pull that grows linearly. Inside: the full lens, with the pull held at its edge value so
      // leaving again starts from there. Over the graph's buttons: the plain graph, as with the
      // mouse away from it, so what a button brings into view (the home button's page) isn't
      // squeezed against the rim of a lens at the button, or hidden there. While a director has
      // the lens act as if the mouse were outside the canvas (see `lensOutside` in the handle), it
      // only ever pulls, as strongly as the director says, measured from the director's box
      // rather than the canvas.
      function aimLens() {
        if (!lastClient) return;
        var rect = canvas.getBoundingClientRect();
        var left = rect.left;
        var top = rect.top;
        var right = rect.left + rect.width;
        var bottom = rect.top + rect.height;
        if (lensOutside && lensOutside.box) {
          var mx = rect.left + rect.width / 2;
          var my = rect.top + rect.height / 2;
          left = mx - lensOutside.box[0];
          right = mx + lensOutside.box[0];
          top = my - lensOutside.box[1];
          bottom = my + lensOutside.box[1];
        }
        var outside = distanceOutside(lastClient[0], lastClient[1], left, top, right, bottom);
        var nextPull;
        var nextInside;
        if (lensOutside) {
          nextPull = 1 - lensOutside.pull * lensStrength(outside, lensReach);
          nextInside = 0;
        } else if (overControls) {
          nextPull = 1;
          nextInside = 0;
        } else {
          nextPull = outside > 0 ? 1 - lensPull * lensStrength(outside, lensReach) : edgePull;
          nextInside = outside > 0 ? 0 : 1;
        }
        // Away from the canvas with no pull, where it was already: nothing to aim. Over the canvas
        // the lens always follows the mouse, even with no pull at its edge (lensPull or lensReach 0).
        if (nextInside === 0 && insideTarget === 0 && nextPull === 1 && pullTarget === 1) return;
        lensTarget = [lastClient[0] - rect.left, lastClient[1] - rect.top];
        pullTarget = nextPull;
        insideTarget = nextInside;
        invalidate();
      }

      function onDocumentMouseLeave() {
        if (pointer) return;
        mouseOver = false;
        insideTarget = 0;
        pullTarget = 1;
        invalidate();
      }

      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);
      canvas.addEventListener("pointerleave", onPointerLeave);
      // Only listened for while the graph can zoom: a wheel listener that may cancel scrolling
      // slows scrolling down over it.
      if (zoomEnabled) canvas.addEventListener("wheel", onWheel, { passive: false });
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
        // The scroll lens's spread puts neighbours out of sight on purpose (see spreadFor): their
        // labels go with them, rather than crowding the rim.
        fadeHiddenLabels: lensMode === "scroll" && lensSpread > 0,
      };

      // Focus lens: keeps the nodes revealed during the current hover (a page budding off the
      // hovered one) where the lens draws them at least their plain size (keepBox around the lens
      // centre, in world space), so one budding off a node near the edge swings round to the open
      // side instead of landing out of sight or squeezed against the rim. The hovered node's other
      // neighbours may lie out of sight, rather than bunch up inside the canvas. The scroll lens
      // has no box: on a phone it is small enough that revealed pages piled up against its edges
      // and stopped moving, and a finger can scroll to whatever lies out of sight.
      function updateKeepBox() {
        if (
          lensMode === "scroll" ||
          revealedInHover.size === 0 ||
          !physicsHovered() ||
          !(fit.k > 0)
        ) {
          simulation.focusBounds(null);
          return;
        }
        var b = keepBox(lens, keepFraction);
        simulation.focusBounds(
          [
            (b[0] - fit.x) / fit.k,
            (b[1] - fit.y) / fit.k,
            (b[2] - fit.x) / fit.k,
            (b[3] - fit.y) / fit.k,
          ],
          revealedInHover,
        );
      }

      // Scroll lens: a point `d` layout pixels from the centre along the canvas's shorter side,
      // where the lens is tightest, as the lens draws it: how far from the centre on screen, and
      // how much a node there is scaled. screenToLayoutRadius goes back.
      function alongShortSide(d) {
        var p =
          width <= height
            ? project(lens, lens.cx + d, lens.cy)
            : project(lens, lens.cx, lens.cy + d);
        return { radius: Math.hypot(p.x - lens.cx, p.y - lens.cy), scale: p.scale };
      }
      function screenToLayoutRadius(r) {
        var u =
          width <= height
            ? unproject(lens, lens.cx + r, lens.cy)
            : unproject(lens, lens.cx, lens.cy + r);
        return Math.hypot(u[0] - lens.cx, u[1] - lens.cy);
      }

      // Scroll lens: spreads the hovered (or selected) node's neighbours round it, so a busy node's
      // links can each be followed and its neighbours tapped. The node sits at the lens centre, and
      // its neighbours go on rings round it (planRings), in the order they already sit, with
      // `lensSpread` pixels clear between them on screen. The first ring is clear of the magnified
      // node, and further rings follow a gap apart for as long as the lens still draws them in
      // full. Any left over go on rings further out, out of sight until scrolled to, `lensSpread`
      // pixels apart wherever they are brought into the lens centre. Null if there is nothing to
      // spread.
      function spreadFor(hovered) {
        if (lensMode !== "scroll" || !(lensSpread > 0) || !hovered) return null;
        var neighbours = [];
        var biggest = 0;
        activeIds.forEach(function (id) {
          var n = renderById.get(id);
          if (n && id !== hovered.sim.id) {
            neighbours.push(n.sim);
            biggest = Math.max(biggest, n.sim.radius);
          }
        });
        if (neighbours.length === 0) return null;
        var base = layoutNodeScale(fit.k);
        // The biggest neighbour's radius and the node's, in layout pixels before the lens.
        var nr = biggest * base;
        var hubEdge = hovered.sim.radius * base * magnification;
        // Three quarters of a gap clear of the magnified node, on screen.
        var clear = screenToLayoutRadius(hubEdge + 0.75 * lensSpread);
        var inner = screenToLayoutRadius(
          hubEdge + 0.75 * lensSpread + nr * alongShortSide(clear).scale,
        );
        var reach = lensReachShort();
        var shownFraction =
          lensEffect.hideScale > 0 ? focusKeepFraction(magnification, lensEffect.hideScale) : 0.9;
        var rings = planRings(neighbours.length, {
          inner: inner,
          shown: 0.95 * Math.max(keepFraction, shownFraction) * reach,
          // Where the lens has shrunk them out of sight (see `visibility` in lens.ts), even towards
          // the corners, where the margin is furthest away.
          hidden:
            lensEffect.hideScale > 0
              ? focusKeepFraction(magnification, goneScale(lensEffect.hideScale)) * lensReachLong()
              : 0,
          // At the lens centre, positions and sizes are both magnified, so this leaves a gap.
          spacing: lensSpread / magnification + 2 * nr,
          fits: function (r) {
            var at = alongShortSide(r);
            return (2 * Math.PI * at.radius) / (lensSpread + 2 * nr * at.scale);
          },
          // A gap clear of the ring inside, on screen, as round each ring.
          next: function (r) {
            var at = alongShortSide(r);
            return screenToLayoutRadius(at.radius + lensSpread + 2 * nr * at.scale);
          },
        });
        if (rings.length === 0) return null;
        return {
          hub: hovered.sim,
          slots: ringSlots(
            hovered.sim,
            neighbours,
            rings.map(function (ring) {
              return ring.count;
            }),
          ),
          radii: rings.map(function (ring) {
            return ring.radius;
          }),
          world: rings.map(function (ring) {
            return ring.radius / fit.k;
          }),
        };
      }

      // Layout pixels from the centre to the inset margin along the canvas's shorter side.
      function lensReachShort() {
        return Math.max(Math.min(width, height) / 2 - effectiveMargin(lens), 1);
      }

      // Layout pixels from the centre to a corner of the inset margin, the furthest it reaches.
      function lensReachLong() {
        var inset = effectiveMargin(lens);
        return Math.max(Math.hypot(width / 2 - inset, height / 2 - inset), 1);
      }

      // Plans the spread for what is hovered now, and hands it to the physics.
      function respread() {
        spread = spreadFor(physicsHovered());
        if (spread) simulation.focusRing(spread.hub, spread.slots, spread.world);
        else simulation.focusRing(null, null, []);
        pullStale = true;
        pullStirred = true;
      }

      // Reads the nodes' `screen` positions, so run it after they are projected.
      function updateLinkPull() {
        if (!pullStale) return;
        pullStale = false;
        var stirred = pullStirred;
        pullStirred = false;
        // While hovering, only the hovered node's links are pulled in, and harder.
        var amount = physicsHovered() ? hoverLinkPull : linkPull * (lens.mix ? lens.mix.amount : 1);
        // A spread sets the hovered node's links to its rings' radii instead.
        var spreading = !!spread && fit.k > 0;
        // No pull, and none left to undo: every link is already at its plain length.
        if (amount === 0 && restAtBase && !spreading) return;
        pullWeightMap.clear();
        var pullHub = physicsHovered();
        if (pullHub) {
          pullWeightMap.set(pullHub.sim.id, 1);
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
        // collision then rebalance the layout around the new lengths. Not when only the physics
        // moved nodes into or out of the pull: the run it is in carries the new lengths, without
        // being woken, so it cools and stops as it would without the lens. Waking it there would
        // feed back on itself, every step pulling links in and so waking it again, restarting
        // stopAfter's clock each time and keeping the graph moving for ever.
        if (stirred) warm(PULL_ALPHA);
      }

      // --- Directing: revealing nodes, a node following the mouse, pinned labels. ---

      // Revealed nodes fade in over this many milliseconds.
      var revealFade = Math.max(0, numberOr(director.revealFade, 600));
      // Whether any node in play is still fading in.
      var revealing = false;
      // Reveal requests ({ ids, from, fade, pop, centre, whenSeen, resolve }) waiting for the
      // start of the next frame.
      var pendingReveals = [];
      // Render nodes revealed `whenSeen` that have yet to be on the canvas: in play and laid out,
      // but drawn (and hit) not at all, nor their links, until then (see showSeen).
      var unseen = new Set();
      // Nodes revealed `whenSeen` are first laid out on a copy of the physics (see
      // startShadowLayout), one request at a time, while the graph on screen goes on as it was:
      // the batch being laid out (null: none), and the requests waiting their turn ({ request,
      // wait }).
      var shadowLayout = null;
      var shadowQueue = [];
      // Reveal requests whose promises are waiting for their nodes to be in: { nodes (render
      // nodes), whenSeen, pending (still being laid out), resolve }.
      var revealWaits = [];
      // The node drawn towards the mouse (see `follow` in the handle), how fast it may move, in
      // screen pixels per second, and the half width and height of the box round the canvas centre
      // it is kept in (null: none).
      var followId = null;
      var followSpeed = 0;
      var followBox = null;
      // Whether following moved a node this frame, so the node under the mouse may have changed.
      var followMoved = false;
      // Set by a director to have the focus lens behave as if the mouse were outside the canvas
      // (see `lensOutside` in the handle): { box: [half width, half height] or null, pull }.
      var lensOutside = null;
      // Where the mouse last was on the page (client coordinates), so the lens can be re-aimed.
      var lastClient = null;

      // The parent a reveal request names for node `id`: one ID for every node, or one per node
      // in an object or a function.
      function parentFrom(from, id) {
        if (typeof from === "string") return from;
        if (typeof from === "function") return from(id);
        if (from && typeof from === "object") return from[id];
        return null;
      }

      function placed(n) {
        return !!n && isFinite(n.x) && isFinite(n.y);
      }

      // Where the nodes in play are centred, or null if none is placed yet.
      function playCentroid() {
        var sx = 0;
        var sy = 0;
        var count = 0;
        for (var i = 0; i < nodes.length; i++) {
          if (!placed(nodes[i])) continue;
          sx += nodes[i].x;
          sy += nodes[i].y;
          count++;
        }
        return count > 0 ? [sx / count, sy / count] : null;
      }

      // Puts a newly revealed node right beside its parent, on the side facing away from the rest
      // of the graph, so it buds off the parent and the physics pushes it out to its place. With no
      // parent placed, beside a neighbour in play; with none of those, just outside the graph. A
      // node that pops in is also flung outwards, so it reaches its place at once. With `centre`, it
      // appears at the middle of the canvas instead, and the physics carries it to its place.
      // `centroid` is playCentroid(), which doesn't change while a batch of reveals is placed.
      function placeRevealed(n, parentId, pop, centre, centroid) {
        n.vx = 0;
        n.vy = 0;
        if (placed(n)) return;
        if (centre) {
          var mid = screenToWorld(width / 2, height / 2);
          if (isFinite(mid[0]) && isFinite(mid[1])) {
            // A pixel off, in no particular direction, so nodes appearing together can part.
            var turn = Math.random() * 2 * Math.PI;
            var off = 1 / Math.max(fit.k, 1e-9);
            n.x = mid[0] + Math.cos(turn) * off;
            n.y = mid[1] + Math.sin(turn) * off;
            return;
          }
        }
        var parent = parentId != null && isInPlay(parentId) ? simById.get(parentId) : null;
        if (!placed(parent)) {
          parent = null;
          for (var i = 0; i < fullModel.links.length && !parent; i++) {
            var l = fullModel.links[i];
            var other = l.source === n ? l.target : l.target === n ? l.source : null;
            if (other && isInPlay(other.id) && placed(other)) parent = other;
          }
        }
        var angle;
        var x0;
        var y0;
        var gap;
        if (parent) {
          x0 = parent.x;
          y0 = parent.y;
          angle =
            centroid && Math.hypot(x0 - centroid[0], y0 - centroid[1]) >= 1
              ? Math.atan2(y0 - centroid[1], x0 - centroid[0])
              : Math.random() * 2 * Math.PI;
          angle += (Math.random() - 0.5) * (Math.PI / 1.5);
          gap = parent.radius + n.radius + 4;
        } else {
          var b = graphBounds();
          x0 = centroid ? centroid[0] : 0;
          y0 = centroid ? centroid[1] : 0;
          angle = Math.random() * 2 * Math.PI;
          gap = isFinite(b.minX)
            ? Math.hypot(b.maxX - b.minX, b.maxY - b.minY) / 2 + Math.max(baseLinkDistance, 30)
            : Math.random() * 10;
        }
        n.x = x0 + Math.cos(angle) * gap;
        n.y = y0 + Math.sin(angle) * gap;
        if (pop && parent) {
          // d3 keeps 0.6 of the velocity each tick, so a node flung at v travels 1.5 v in all:
          // most of a link's length, which the springs and repulsion then settle.
          var fling = Math.max(0.6 * baseLinkDistance, 3 * (parent.radius + n.radius)) / 1.5;
          n.vx = Math.cos(angle) * fling;
          n.vy = Math.sin(angle) * fling;
        }
      }

      // Swaps the simulation for one over the nodes in play now, keeping where every node is, how
      // warm the physics was (at least `warmth`), and what is hovered, pinned or dragged.
      function rebuildPlay(warmth) {
        var alpha = simulation.alpha();
        simulation.stop();
        setPlay();
        sceneInput.nodes = renderNodes;
        sceneInput.links = drawnLinks();
        startSimulation();
        simulation.alpha(Math.max(alpha, warmth));
        // A node revealed next to the hovered one joins its highlighted neighbourhood.
        activeIds = applyHover(renderNodes, renderLinks, hoveredNodeId);
        respread();
        syncPhysics();
        invalidate();
      }

      // Puts the nodes of every waiting reveal request in play, each placed by its parent, and
      // starts them fading in, or for `whenSeen`, laying them out unseen. Runs at the start of a
      // frame.
      function applyReveals() {
        if (pendingReveals.length === 0) return;
        var requests = pendingReveals;
        pendingReveals = [];
        if (inPlay === null) {
          // Every node is in play already.
          for (var q = 0; q < requests.length; q++) requests[q].resolve();
          return;
        }
        var centroid = playCentroid();
        var added = 0;
        for (var r = 0; r < requests.length; r++) {
          var request = requests[r];
          var ids = request.ids;
          var wait = {
            nodes: [],
            whenSeen: request.whenSeen,
            pending: request.whenSeen,
            resolve: request.resolve,
          };
          revealWaits.push(wait);
          if (request.whenSeen) {
            // Laid out on a copy of the physics first, then put in play (finishShadowLayout).
            shadowQueue.push({ request: request, wait: wait });
            continue;
          }
          for (var i = 0; i < ids.length; i++) {
            var id = ids[i];
            var sim = simById.get(id);
            if (!sim || inPlay.has(id)) continue;
            var pop = !!request.pop;
            placeRevealed(sim, parentFrom(request.from, id), pop, !!request.centre, centroid);
            inPlay.add(id);
            // It moves wherever it is until the physics has cooled (see updateSimWindow).
            settling.add(id);
            revealedInHover.add(id);
            var rn = renderById.get(id);
            rn.revealMs = Math.max(0, numberOr(request.fade, revealFade));
            rn.revealPop = pop;
            rn.highlight = 0;
            rn.reveal = rn.revealMs > 0 ? 0 : 1;
            if (rn.reveal < 1) revealing = true;
            wait.nodes.push(rn);
            added++;
          }
        }
        if (!shadowLayout && shadowQueue.length > 0) startShadowLayout();
        if (added === 0) return;
        // Warm enough for the new nodes to find their places, without shaking up the rest.
        rebuildPlay(0.3);
      }

      // The links drawn: those in play, less any to a node not yet seen, which come in with it.
      function drawnLinks() {
        if (unseen.size === 0) return renderLinks;
        return renderLinks.filter(function (l) {
          return !unseen.has(l.source) && !unseen.has(l.target);
        });
      }

      // Starts laying out the next request's nodes revealed `whenSeen` on a copy of the physics: a
      // copy of every placed node in play, held where it is, and one of each new node, budding off
      // its parent as placeRevealed would place it. The graph on screen goes on as it was meanwhile
      // (see stepShadowLayout); once the copy has cooled, the new nodes come into play where it put
      // them (finishShadowLayout).
      function startShadowLayout() {
        var job = shadowQueue.shift();
        var copyById = new Map();
        var copies = [];
        function copyOf(n) {
          var c = {};
          for (var key in n) c[key] = n[key];
          delete c.index;
          c.vx = 0;
          c.vy = 0;
          c.fx = null;
          c.fy = null;
          copyById.set(n.id, c);
          copies.push(c);
          return c;
        }
        // Where each node in play was, to move the new ones with the graph's drift meanwhile.
        var shown = [];
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (!placed(n)) continue;
          var held = copyOf(n);
          held.fx = n.x;
          held.fy = n.y;
          shown.push([n, n.x, n.y]);
        }
        var fresh = [];
        var request = job.request;
        for (var j = 0; j < request.ids.length; j++) {
          var id = request.ids[j];
          if (!simById.has(id) || inPlay.has(id) || copyById.has(id)) continue;
          copyOf(simById.get(id));
          fresh.push(id);
        }
        // Each new node's neighbours, to bud it off one already placed when its parent isn't.
        var near = new Map();
        for (var l = 0; l < fullModel.links.length; l++) {
          var link = fullModel.links[l];
          var s0 = link.source.id;
          var t0 = link.target.id;
          if (!copyById.has(s0) || !copyById.has(t0)) continue;
          if (!near.has(s0)) near.set(s0, []);
          if (!near.has(t0)) near.set(t0, []);
          near.get(s0).push(t0);
          near.get(t0).push(s0);
        }
        var centroid = playCentroid();
        var b = graphBounds();
        var placedCopies = new Set(
          shown.map(function (e) {
            return e[0].id;
          }),
        );
        for (var f = 0; f < fresh.length; f++) {
          var c = copyById.get(fresh[f]);
          var parentId = parentFrom(request.from, c.id);
          var parent = placedCopies.has(parentId) ? copyById.get(parentId) : null;
          var others = near.get(c.id) || [];
          for (var o = 0; o < others.length && !parent; o++) {
            if (placedCopies.has(others[o])) parent = copyById.get(others[o]);
          }
          var angle;
          if (parent) {
            angle =
              centroid && Math.hypot(parent.x - centroid[0], parent.y - centroid[1]) >= 1
                ? Math.atan2(parent.y - centroid[1], parent.x - centroid[0])
                : Math.random() * 2 * Math.PI;
            angle += (Math.random() - 0.5) * (Math.PI / 1.5);
            var gap = parent.radius + c.radius + 4;
            c.x = parent.x + Math.cos(angle) * gap;
            c.y = parent.y + Math.sin(angle) * gap;
          } else {
            angle = Math.random() * 2 * Math.PI;
            var out = isFinite(b.minX)
              ? Math.hypot(b.maxX - b.minX, b.maxY - b.minY) / 2 + Math.max(baseLinkDistance, 30)
              : Math.random() * 10;
            c.x = (centroid ? centroid[0] : 0) + Math.cos(angle) * out;
            c.y = (centroid ? centroid[1] : 0) + Math.sin(angle) * out;
          }
          placedCopies.add(c.id);
        }
        var links = [];
        for (var k = 0; k < fullModel.links.length; k++) {
          var fl = fullModel.links[k];
          var cs = copyById.get(fl.source.id);
          var ct = copyById.get(fl.target.id);
          if (cs && ct) links.push({ source: cs, target: ct });
        }
        var sim = createSimulation(
          d3,
          { nodes: copies, links: links, linkKeys: fullModel.linkKeys },
          simulationForces,
        );
        sim.stop();
        sim.alpha(1);
        shadowLayout = { sim: sim, copyById: copyById, fresh: fresh, shown: shown, job: job };
      }

      // Steps the copy of the physics laying out nodes revealed `whenSeen`, for at most
      // SHADOW_LAYOUT_BUDGET ms (at least one step), and puts them in play once it has cooled.
      function stepShadowLayout() {
        if (!shadowLayout) return;
        var sim = shadowLayout.sim;
        var until = performance.now() + SHADOW_LAYOUT_BUDGET;
        do {
          sim.tick();
        } while (sim.alpha() >= SIM_SETTLED_ALPHA && performance.now() < until);
        if (sim.alpha() < SIM_SETTLED_ALPHA) finishShadowLayout();
      }

      // Puts the nodes the copy of the physics laid out in play where it put them, moved with the
      // graph's drift since, unseen: each fades in the first time it is on the canvas (showSeen).
      function finishShadowLayout() {
        var done = shadowLayout;
        shadowLayout = null;
        var dx = 0;
        var dy = 0;
        for (var i = 0; i < done.shown.length; i++) {
          dx += done.shown[i][0].x - done.shown[i][1];
          dy += done.shown[i][0].y - done.shown[i][2];
        }
        if (done.shown.length > 0) {
          dx /= done.shown.length;
          dy /= done.shown.length;
        }
        var request = done.job.request;
        var wait = done.job.wait;
        var added = 0;
        for (var j = 0; j < done.fresh.length; j++) {
          var id = done.fresh[j];
          if (inPlay.has(id)) continue;
          var sim = simById.get(id);
          var c = done.copyById.get(id);
          sim.x = c.x + dx;
          sim.y = c.y + dy;
          sim.vx = 0;
          sim.vy = 0;
          inPlay.add(id);
          var rn = renderById.get(id);
          rn.revealMs = Math.max(0, numberOr(request.fade, revealFade));
          rn.revealPop = !!request.pop;
          rn.highlight = 0;
          // Not drawn at all until it is first on the canvas (see showSeen).
          rn.reveal = 0;
          unseen.add(rn);
          wait.nodes.push(rn);
          added++;
        }
        wait.pending = false;
        if (added > 0) {
          // The view stays where it is, and the new nodes come in round it, rather than it moving
          // to the middle of the bigger graph.
          if (lensMode === "scroll") {
            if (!scrollFocus && !panTarget) scrollFocus = fitCentre();
          } else if (!viewCentre) {
            viewCentre = fitCentre();
          }
          rebuildPlay(SHADOW_INSERT_WARMTH);
        }
        if (shadowQueue.length > 0) startShadowLayout();
        invalidate();
      }

      // Starts fading in each node revealed `whenSeen` that is on the canvas now (any of it), once
      // laid out. Runs after the nodes are projected.
      function showSeen() {
        var seen = false;
        unseen.forEach(function (n) {
          var s = n.screen;
          var r = n.sim.radius * s.scale;
          if (s.x + r < 0 || s.y + r < 0 || s.x - r > width || s.y - r > height) return;
          unseen.delete(n);
          n.reveal = n.revealMs > 0 ? 0 : 1;
          if (n.reveal < 1) revealing = true;
          seen = true;
        });
        if (!seen) return;
        sceneInput.links = drawnLinks();
        dirty = true;
      }

      // Resolves the promise of each reveal request whose nodes are in: faded in, or for
      // `whenSeen`, laid out and faded in if they were on the canvas (the rest come in when seen).
      function settleRevealWaits() {
        var waiting = [];
        for (var i = 0; i < revealWaits.length; i++) {
          var w = revealWaits[i];
          var done =
            !w.pending &&
            w.nodes.every(function (n) {
              return n.reveal >= 1 || unseen.has(n);
            });
          if (done) w.resolve();
          else waiting.push(w);
        }
        revealWaits = waiting;
      }

      // Fades revealed nodes in; true while any still is.
      function stepReveal(dt) {
        if (!revealing) return false;
        var still = false;
        for (var i = 0; i < renderNodes.length; i++) {
          var n = renderNodes[i];
          if (n.reveal >= 1 || unseen.has(n)) continue;
          n.reveal = approach(n.reveal, 1, dt / n.revealMs);
          if (n.reveal < 1) still = true;
        }
        revealing = still;
        return true;
      }

      // The node following holds still (fx/fy) between its steps, so the physics (the pull to the
      // centre above all) can't drag it back; null when it holds none.
      var followHeld = null;
      function releaseFollow() {
        // A hovered or dragged node keeps the pin that hovering or dragging gave it.
        if (followHeld && followHeld !== pinned && followHeld !== dragged) {
          followHeld.fx = null;
          followHeld.fy = null;
        }
        followHeld = null;
      }

      // Moves the followed node towards the point under the mouse: easing in, at no more than
      // `followSpeed` screen pixels a second. While it follows, the physics doesn't move it. A
      // hovered or dragged node stays put, and with the mouse away the physics has it back.
      function followMouse(dt) {
        followMoved = false;
        var n = followId !== null && isInPlay(followId) ? simById.get(followId) : null;
        if (
          !n ||
          !placed(n) ||
          !mousePoint ||
          pointer ||
          !(followSpeed > 0) ||
          n === pinned ||
          n === dragged
        ) {
          releaseFollow();
          return;
        }
        if (followHeld !== n) releaseFollow();
        followHeld = n;
        // In a box, the node strains towards a mouse outside it: the further away the mouse, the
        // closer to the box's edge, which it never quite reaches (tanh on each axis).
        var tx = mousePoint[0];
        var ty = mousePoint[1];
        if (followBox) {
          tx = width / 2 + followBox[0] * Math.tanh((tx - width / 2) / followBox[0]);
          ty = height / 2 + followBox[1] * Math.tanh((ty - height / 2) / followBox[1]);
        }
        var w = screenToWorld(tx, ty);
        var dx = w[0] - n.x;
        var dy = w[1] - n.y;
        var dist = Math.hypot(dx, dy);
        if (isFinite(dist) && dist >= 0.5) {
          var ease = dist * easeFactor(0.04, dt);
          var cap = (followSpeed * dt) / 1000 / Math.max(fit.k, 1e-9);
          var step = Math.min(dist, ease, cap);
          n.x += (dx / dist) * step;
          n.y += (dy / dist) * step;
          followMoved = true;
        }
        // The box is a hard limit: however the lens has just moved, the node is drawn inside it.
        if (followBox) {
          var at = project(lens, n.x * fit.k + fit.x, n.y * fit.k + fit.y);
          var bx = clamp(at.x, width / 2 - followBox[0], width / 2 + followBox[0]);
          var by = clamp(at.y, height / 2 - followBox[1], height / 2 + followBox[1]);
          if (bx !== at.x || by !== at.y) {
            var back = screenToWorld(bx, by);
            if (isFinite(back[0]) && isFinite(back[1])) {
              n.x = back[0];
              n.y = back[1];
              followMoved = true;
            }
          }
        }
        n.fx = n.x;
        n.fy = n.y;
        if (!followMoved) return;
        pullStale = true;
        pullStirred = true;
        invalidate();
        // Its neighbours in play are pulled along by their links.
        for (var i = 0; i < renderLinks.length; i++) {
          if (renderLinks[i].source.sim === n || renderLinks[i].target.sim === n) {
            warm(0.05);
            break;
          }
        }
      }

      // Hands the director its hover events, oldest first.
      function notifyHovers() {
        if (hoverEvents.length === 0) return;
        var events = hoverEvents;
        hoverEvents = [];
        for (var i = 0; i < events.length; i++) {
          try {
            director.onHover(events[i]);
          } catch (err) {
            console.error("[Graph] Director error:", err);
          }
        }
      }

      // What a director can do with the graph once it is up (see the scripting API below).
      var handle = {
        /** Every node in the graph, in play or not: { id, text, tag, external }. */
        nodes: function () {
          return fullModel.nodes.map(function (n) {
            return { id: n.id, text: n.text, tag: n.tag, external: n.external };
          });
        },
        /** Every link in the graph as [source ID, target ID]. */
        links: function () {
          return fullModel.links.map(function (l) {
            return [l.source.id, l.target.id];
          });
        },
        /** Whether node `id` is in play (shown). */
        isRevealed: function (id) {
          return simById.has(id) && isInPlay(id);
        },
        /**
         * Puts nodes in play at the start of the next frame, fading them in. `from` names the node
         * each one buds off: one ID for all, or an object or function giving one per node.
         * `options.fade` overrides the director's `revealFade` (ms); `options.pop` makes them pop in,
         * growing past their size and back, and flings them out to their places. `options.centre`
         * has them appear at the middle of the canvas instead of beside their parents.
         * `options.whenSeen` lays them out unseen first, on a copy of the physics with everything
         * in play held where it is, while the graph on screen goes on as it was; once that has
         * cooled they come into play where it put them, and each fades in the first time any of it
         * is on the canvas, by the view moving or by the physics bringing it in. Returns a promise that
         * resolves once they are in: faded in, or with `whenSeen`, laid out and faded in where they
         * were on the canvas (or when the graph is torn down).
         */
        reveal: function (ids, from, options) {
          var request = {
            ids: [].concat(ids || []),
            from: from,
            fade: options && options.fade,
            pop: !!(options && options.pop),
            centre: !!(options && options.centre),
            whenSeen: !!(options && options.whenSeen),
            resolve: null,
          };
          var done = new Promise(function (resolve) {
            request.resolve = resolve;
          });
          pendingReveals.push(request);
          invalidate();
          return done;
        },
        /**
         * Draws node `id` towards the mouse at up to `speed` screen pixels a second; null stops.
         * `box`, a size in screen pixels ([width, height] or one number for both), keeps it in a
         * box that size at the centre of the canvas, straining towards a mouse outside it.
         */
        follow: function (id, speed, box) {
          followId = id == null ? null : id;
          followSpeed = numberOr(speed, 120);
          followBox = halfBox(box);
          invalidate();
        },
        /**
         * Has the focus lens behave as if the mouse were outside the canvas, or as usual again
         * (false). It doesn't magnify round the mouse; it pulls the graph towards it, by how far the
         * mouse is outside `options.box` (a size in screen pixels at the middle of the canvas,
         * [width, height] or one number; without one, the canvas itself, so the mouse is always on
         * its edge), as strongly as `options.pull` (0 to 0.9; default the graph's `lensPull`; 0
         * shows the plain fitted graph). Nothing holds the fit meanwhile, not even a hover, so the
         * whole graph stays fitted to the canvas, and links near the mouse aren't pulled in.
         */
        lensOutside: function (options) {
          if (!options) {
            lensOutside = null;
          } else {
            lensOutside = {
              box: halfBox(options.box),
              pull: clamp(numberOr(options.pull, lensPull), 0, 0.9),
            };
          }
          aimLens();
          invalidate();
        },
        /**
         * Has the lens magnify `m` times at its centre (1 to 16; 1: not at all, the plain fitted
         * graph) in place of the graph's `lensMagnification`, or as the graph has it again (null),
         * easing there over `fade` ms (default the graph's `lensTransition`; 0: at once). On the
         * focus lens, this is the lens inside the canvas, round the mouse; the pull outside is as
         * it was.
         */
        magnify: function (m, fade) {
          var to = m == null ? baseMagnification : clamp(numberOr(m, baseMagnification), 1, 16);
          var ms = Math.max(0, numberOr(fade, lensTransition));
          zoom = { from: magnification, to: to, t: 0, ms: ms };
          invalidate();
        },
        /** Which lens the graph has: "focus" (follows the mouse) or "scroll" (touch screens). */
        lensMode: function () {
          return lensMode;
        },
        /**
         * Clears a hover or tap selection. On the scroll lens, also eases back to the middle of
         * the graph and stops any fling, leaving the plain fitted graph without a spread.
         */
        unfocus: function () {
          centreHover = false;
          heldFocus = false;
          viewFollow = null;
          updateHoverInfo(null);
          velocity = [0, 0];
          if (lensMode === "scroll") panTarget = { at: defaultScrollFocus, release: true };
          invalidate();
        },
        /**
         * Highlights node `id` (in play) as a hover or a tap selection does, whatever is under the
         * mouse or the lens centre, and simulates it as one too: the node is pinned and its
         * neighbourhood simulated apart from the rest. On the scroll lens it is brought to the
         * centre as a selecting tap brings a node, and followed until the next touch; the focus
         * lens leaves the view as it is. Highlighted while the graph's first layout forms, it is
         * simulated so only once that has cooled. A touch lets go of it; with a mouse, only
         * moving onto the node or one of its neighbours (which hovers that one), or pressing
         * (which, off them, clears the highlight), does; with `clickToNavigate`, only pressing.
         * Null clears it, as `unfocus` does.
         */
        focus: function (id) {
          if (id == null) {
            handle.unfocus();
            return;
          }
          var n = renderById.get(id);
          if (!n || !isInPlay(id)) return;
          centreHover = false;
          heldFocus = true;
          updateHoverInfo(id);
          // Also when it was hovered already, so updateHoverInfo changed nothing.
          catchUpHover();
          velocity = [0, 0];
          if (lensMode === "scroll") {
            var node = n.sim;
            panTarget = {
              at: function () {
                return [node.x, node.y];
              },
              hold: true,
            };
          } else {
            // The cursor shows what is under the mouse, not the held node.
            canvas.style.cursor = cursorFor(mousePoint ? pickNode(mousePoint) : null);
          }
          invalidate();
        },
        /** Turns the director's `stableFit` on or off. */
        setStableFit: function (on) {
          stableFit = !!on;
          invalidate();
        },
        /** Pins node `id`'s label on (true, or an amount from 0 to 1) or lets it go (false). */
        pinLabel: function (id, on) {
          var n = renderById.get(id);
          if (!n) return;
          n.labelPin = on === false ? 0 : typeof on === "number" ? clamp(on, 0, 1) : 1;
          invalidate();
        },
        /** Where each placed node in play is now, in world coordinates, by ID. */
        positions: function () {
          var out = {};
          for (var i = 0; i < nodes.length; i++) {
            if (placed(nodes[i])) out[nodes[i].id] = [nodes[i].x, nodes[i].y];
          }
          return out;
        },
        /**
         * Lays the graph out `s` times as far apart as the site's settings would (links, repulsion
         * and collision; nodes keep their size), easing to it; 1 or nothing goes back to them.
         */
        spacing: function (s) {
          var next = validScale(s);
          if (next === spacing) return;
          spacing = next;
          baseLinkDistance = plainLinkDistance * spacing;
          simulationForces.linkDistance = baseLinkDistance;
          simulationForces.lengthScale = spacing;
          simulation.lengthScale(spacing);
          // Every rest length is worked out again from the new link distance (see updateLinkPull).
          restAtBase = false;
          pullStale = true;
          warm(SPACING_ALPHA);
          invalidate();
        },
        /** The ID of the hovered node, or null. */
        hovered: function () {
          return hoveredNodeId;
        },
        /**
         * Lets the graph be zoomed (the mouse wheel, a trackpad pinch, two fingers), if its `zoom`
         * option allows it, or stops it (false). A directed graph starts without, unless the
         * director's `zoom` is true. Stopping leaves the zoom as it is.
         */
        allowZoom: function (on) {
          zoomEnabled = zoomOption && !!on;
          if (zoomEnabled) {
            canvas.addEventListener("wheel", onWheel, { passive: false });
          } else {
            canvas.removeEventListener("wheel", onWheel);
            pinch = null;
          }
        },
      };

      // The home and locate buttons, and the graph opening with `focusCurrent`: highlights page
      // `id` as a director's `focus` does (the intro's finale highlights its last page so), and
      // centres the view on it as far as the graph allows (on the scroll lens, followed until the
      // next touch; on the focus lens, until the view is moved or zoomed by hand or the highlight
      // is let go of). With `zoomBack`, also zooms back to the size the graph was first drawn at.
      // Does nothing while the page isn't in the graph.
      function goToPage(id, zoomBack) {
        // A folder's page is named "folder/"; a home page set as "folder" means it.
        if (!simById.has(id) && simById.has(id + "/")) id = id + "/";
        var node = simById.get(id);
        if (!node || !isInPlay(id)) return;
        if (zoomBack) zoomTo(1);
        handle.focus(id);
        if (lensMode === "focus") viewFollow = node;
      }
      function goHome() {
        goToPage(homeId, true);
      }
      function goToCurrent() {
        goToPage(slug, false);
      }
      if (focusCurrentPage) goToPage(slug, true);

      // --- The simulated window: a graph bigger than the canvas is only simulated round the view. ---

      // Where the simulated box was last put: the world point at its centre and the layout scale
      // it was worked out at. Null while nothing is held still.
      var simWindow = null;
      // Set when what has to keep moving may have changed (a hover, a drag, nodes coming into
      // play), so the box is worked out again on the next frame.
      var simWindowStale = false;
      // Whether the first layout has cooled enough for nodes to be held still.
      var layoutSettled = false;
      // IDs of nodes revealed since the physics last cooled: they aren't held still, wherever they
      // are, until they have found their places.
      var settling = new Set();

      // Notes when the first layout has cooled; whether it has. A focus held while it formed is
      // simulated from then (see physicsHovered).
      function checkLayoutSettled() {
        if (!layoutSettled && simulation.alpha() < SIM_SETTLED_ALPHA) {
          layoutSettled = true;
          catchUpHover();
        }
        return layoutSettled;
      }

      // Holds still every node in play outside a box SIM_WINDOW times the canvas round the view,
      // while the graph is bigger than the canvas, except the hovered or dragged neighbourhood and
      // a followed node: a neighbour out of sight comes in to its hovered node as usual. Nor are
      // nodes revealed since the physics last cooled, so none is held where it budded off. The box
      // only moves once the view has moved or zoomed by SIM_WINDOW_SLACK, as moving it rebuilds
      // the pairwise forces; nodes that wander out of it meanwhile go on moving until then.
      function updateSimWindow() {
        if (!checkLayoutSettled()) return;
        if (settling.size > 0 && simulation.alpha() < SIM_SETTLED_ALPHA) {
          settling.clear();
          simWindowStale = true;
        }
        if (!overflowing || !(fit.k > 0)) {
          if (simWindow) {
            simWindow = null;
            simulation.freeze(null);
          }
          return;
        }
        var c = fitCentre();
        if (
          simWindow &&
          !simWindowStale &&
          Math.abs(c[0] - simWindow.x) * fit.k < SIM_WINDOW_SLACK * width &&
          Math.abs(c[1] - simWindow.y) * fit.k < SIM_WINDOW_SLACK * height &&
          Math.abs(fit.k / simWindow.k - 1) < SIM_WINDOW_SLACK
        ) {
          return;
        }
        simWindowStale = false;
        var hx = (SIM_WINDOW * width) / 2 / fit.k;
        var hy = (SIM_WINDOW * height) / 2 / fit.k;
        var still = new Set();
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (n === dragged || n.id === followId || activeIds.has(n.id) || settling.has(n.id)) {
            continue;
          }
          if (Math.abs(n.x - c[0]) > hx || Math.abs(n.y - c[1]) > hy) still.add(n.id);
        }
        simWindow = { x: c[0], y: c[1], k: fit.k };
        simulation.freeze(still);
      }

      // One loop: step the physics, place everything through the fit and lens, build the frame's
      // instance buffers and draw them, then update link rest lengths for the next step. Once
      // nothing moves, fades or waits to be drawn, it sleeps, asking for no frames, until something
      // that may change the picture wakes it: a pointer on the canvas, the mouse moving the lens, a
      // director's call, an image loading, a theme change, the canvas coming back on screen.
      var stopAnimation = false;
      var sleeping = false;
      var lastTime = performance.now();
      // Whether any of the canvas is on screen. Off it, the physics still runs, so the graph is
      // settled when it is scrolled to, but nothing is drawn.
      var onScreen = true;

      function wake() {
        if (!sleeping || stopAnimation) return;
        sleeping = false;
        // Time spent asleep doesn't count: the first frame back moves things on by one frame.
        lastTime = performance.now() - FRAME_MS;
        requestAnimationFrame(animate);
      }

      function invalidate() {
        dirty = true;
        wake();
      }

      function onThemeChange() {
        readTheme();
        allRenderNodes.forEach(paint);
        invalidate();
      }
      document.addEventListener("themechange", onThemeChange);

      var screenWatch =
        typeof IntersectionObserver === "function"
          ? new IntersectionObserver(function (entries) {
              onScreen = entries[entries.length - 1].isIntersecting;
              if (onScreen) wake();
            })
          : null;
      if (screenWatch) screenWatch.observe(canvas);

      // Whether the renderer can draw yet (its shaders may still be compiling). If they failed,
      // the graph is torn down and replaced by a message.
      function rendererReady() {
        try {
          return renderer.ready();
        } catch (err) {
          console.error("[Graph] Could not set up WebGL2:", err);
          teardown();
          showMessage(graph, "The graph needs WebGL2, which this browser doesn't support.");
          return false;
        }
      }

      function animate(now) {
        if (stopAnimation) return;
        var dt = clamp((now || performance.now()) - lastTime, 0, 50);
        lastTime = now || performance.now();

        // The director hears about hovers first, so the nodes it reveals in response come into
        // play this frame.
        notifyHovers();
        var viewMoved = stepView(dt);
        if (viewMoved) {
          dirty = true;
          pullStale = true;
        }
        // After the lens has moved, so revealed and followed nodes are placed through the lens they
        // are drawn with.
        applyReveals();
        if (stepReveal(dt)) dirty = true;
        followMouse(dt);
        updateSimWindow();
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
            // Warm already, so warm() alone wouldn't start a new run.
            restartRun();
            warm(0.3);
          }
          dragged.fx = dragged.x = w[0];
          dragged.fy = dragged.y = w[1];
          focusPoint = [w[0], w[1]];
          simulation.focusCentre(focusPoint);
          dirty = true;
        }
        var still = false;
        updateKeepBox();
        // Each group is also brought to a stop at the end of a run (see restartRun).
        var restRun = runFactor(1, lastTime);
        if (physicsHovered() || dragged) {
          var elapsed = lastTime - runStart;
          var focusMotion = Math.min(
            settleFactor(elapsed, focusHold, settleFade),
            runFactor(0, lastTime),
          );
          // A drag moves the whole graph as one, on the hovered group's schedule.
          var restMotion = dragged
            ? focusMotion
            : Math.min(settleFactor(elapsed, restHold, settleFade), restRun);
          simulation.settle(focusMotion, restMotion);
          // Settled, but still stepped while a revealed node is out of view or a neighbour out of
          // its place in the spread, so it is brought there.
          var tolerance = KEEP_TOLERANCE / Math.max(fit.k, 1e-9);
          still =
            focusMotion === 0 &&
            restMotion === 0 &&
            !simulation.focusOutOfBounds(tolerance) &&
            !simulation.focusOffRing(tolerance);
        } else {
          simulation.settle(1, restRun);
          if (restRun === 0) {
            // The run is over: cooled, so whatever wakes the physics next starts a new one.
            still = true;
            simulation.alpha(0);
          }
        }
        if (!still && simulation.alpha() >= simulation.alphaMin()) {
          simulation.tick();
          measureRun(lastTime);
          dirty = true;
          pullStale = true;
        }
        stepShadowLayout();
        // This step may have cooled the first layout, by a tick or by ending the run.
        checkLayoutSettled();

        if (imagesStale) {
          imagesStale = false;
          updateImages();
          dirty = true;
        }
        if ((dirty || highlightFading) && onScreen && rendererReady()) {
          dirty = false;
          // Nodes still fading in after being revealed are drawn (and hit) only as far as they are.
          projectNodes(renderNodes, fit, lens, lensEffect);
          // Nodes revealed out of sight come in the first time they are on the canvas.
          if (unseen.size > 0) showSeen();
          if (revealWaits.length > 0) settleRevealWaits();
          // Nodes and the lens move under a resting mouse too, so check what it is over now. The
          // scroll lens's mouse rests at the centre, with the graph dragged and flung beneath it.
          // A followed node reaching the mouse is hovered without the mouse moving. A director's
          // focus holds the highlight, whatever is under either; with clickSelects, only clicks
          // change it.
          if (!heldFocus) {
            if (lensMode === "scroll") {
              if (centreHover) updateHoverInfo(centreHoverId());
            } else if (
              !clickSelects &&
              (hoveredNodeId !== null || pendingHoverId !== null || (followMoved && enableHover)) &&
              mousePoint &&
              !pointer
            ) {
              hoverAt(hoverIdAt(mousePoint));
            }
          }
          // Fade the highlight towards whatever is hovered now (at once with no hoverFade: the
          // step is then infinite, or NaN, and approach lands on the target).
          var fadeStep = dt / hoverFade;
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
        if (stopAnimation) return;
        updateLinkPull();

        var busy =
          (onScreen && (dirty || highlightFading)) ||
          viewMoved ||
          pendingReveals.length > 0 ||
          shadowLayout !== null ||
          hoverEvents.length > 0 ||
          imagesStale ||
          (!still && simulation.alpha() >= simulation.alphaMin());
        if (busy) requestAnimationFrame(animate);
        else sleeping = true;
      }
      if (typeof director.attach === "function") {
        try {
          director.attach(handle);
        } catch (err) {
          console.error("[Graph] Director error:", err);
        }
      }
      function teardown() {
        stopAnimation = true;
        cancelPendingHover();
        simulation.stop();
        // A director waiting on a reveal isn't left waiting for ever.
        for (var w = 0; w < revealWaits.length; w++) revealWaits[w].resolve();
        for (var p = 0; p < pendingReveals.length; p++) pendingReveals[p].resolve();
        revealWaits = [];
        pendingReveals = [];
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("wheel", onWheel);
        if (homeButton) homeButton.removeEventListener("click", goHome);
        if (locateButton) locateButton.removeEventListener("click", goToCurrent);
        window.removeEventListener("pointermove", onWindowPointerMove);
        document.documentElement.removeEventListener("mouseleave", onDocumentMouseLeave);
        document.removeEventListener("themechange", onThemeChange);
        if (screenWatch) screenWatch.disconnect();
        renderer.destroy();
      }

      animate();
      return teardown;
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
      // Simplified, as the nodes' ids are, so the tag index ("tags/index") is seen as visited too.
      addToVisited(simplifySlug(slug));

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
    // Each graph recolours itself when the theme changes (see onThemeChange in renderGraph).

    // --- Scripting API: another plugin's script can draw a graph of its own and direct it. ---
    //
    // window.quartzGraph.render(container, slug, director) draws a graph into `container`, an
    // element with a fixed size whose `data-cfg` holds the graph options (as the Graph component
    // writes them), with `slug` (a simplified slug) as the current page. It resolves to a function
    // that tears the graph down again; the caller handles navigation (a theme change recolours the
    // graph by itself). Every field of `director` is optional:
    //   initial: string[]       node IDs in play at first (default: every node)
    //   positions: {id: [x, y]} where to start nodes, in world coordinates
    //   revealFade: number      ms a revealed node takes to fade in (default 600)
    //   stableFit: boolean      keep the canvas-sized box round the origin in view (see above)
    //   spacing: number         lay the graph out this many times as far apart (see handle.spacing)
    //   canOpen(id): boolean    whether clicking node `id` opens it (default: yes)
    //   onHover(id | null)      called, at the start of a frame, whenever the hovered node changes
    //   attach(handle)          called once before the first frame with the handle defined above
    // The API is ready once d3 has loaded; "quartz-graph:ready" is dispatched on `document` then.
    // `recolours` says a theme change recolours a graph in place, so a caller needn't redraw it.
    window.quartzGraph = {
      version: 1,
      recolours: true,
      render: function (container, slug, director) {
        return renderGraph(container, slug, undefined, director || {});
      },
    };
    document.dispatchEvent(new CustomEvent("quartz-graph:ready"));
  }
})();
