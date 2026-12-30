import { describe, expect, it } from "vitest";
import Graph, {
  cssLength,
  mergeGraphConfig,
  resolveGraphOptions,
  sizeStyle,
  type D3Config,
} from "../src/components/Graph";
import { defaultDisplayOptions, defaultForceOptions } from "../src/components/scripts/obsidian";

describe("Graph Component", () => {
  it("should create a Graph component with default options", () => {
    const component = Graph({});

    expect(component).toBeDefined();
    expect(typeof component).toBe("function");
  });

  it("should create a Graph component with custom options", () => {
    const component = Graph({
      localGraph: {
        depth: 2,
        drag: false,
        zoom: true,
      },
      globalGraph: {
        depth: -1,
        focusOnHover: true,
      },
    });

    expect(component).toBeDefined();
    expect(typeof component).toBe("function");
  });

  it("should export component with css property", () => {
    const component = Graph({});

    expect(component.css).toBeDefined();
    expect(typeof component.css).toBe("string");
  });

  it("should export component with afterDOMLoaded script", () => {
    const component = Graph({});

    expect(component.afterDOMLoaded).toBeDefined();
    expect(typeof component.afterDOMLoaded).toBe("string");
  });
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function findVNode(node: any, match: (props: any) => boolean): any {
  if (!node || typeof node !== "object") return null;
  if (node.props && match(node.props)) return node;
  const children = node.props?.children;
  for (const child of Array.isArray(children) ? children : [children]) {
    const found = findVNode(child, match);
    if (found) return found;
  }
  return null;
}

describe("Graph buttons and zoom", () => {
  it("draws the global graph button as an expand icon with a tooltip", () => {
    const component = Graph({});
    const tree = component({ cfg: { locale: "en-US" } } as never);
    const button = findVNode(tree, (p) => p.class === "global-graph-icon");
    expect(button).toBeTruthy();
    expect(button.type).toBe("button");
    expect(button.props["data-tooltip"]).toBe("Open global graph");
    expect(button.props["aria-label"]).toBe("Open global graph");
    expect(findVNode(button, (p) => typeof p.points === "string")).toBeTruthy();
  });

  it("zooms, focuses the current page and has home and locate buttons on the global graph only", () => {
    const { localGraph, globalGraph } = resolveGraphOptions();
    expect(localGraph).toMatchObject({
      zoom: false,
      homeButton: false,
      homePage: "index",
      locateButton: false,
      focusCurrent: false,
    });
    expect(globalGraph).toMatchObject({
      zoom: true,
      homeButton: true,
      homePage: "index",
      locateButton: true,
      focusCurrent: true,
    });
    expect(globalGraph).toMatchObject({ maxZoomIn: 400, maxZoomOut: 25 });
  });

  it("leaves the touch spread off and stops the physics by default", () => {
    const { globalGraph } = resolveGraphOptions();
    expect(globalGraph.display.lensSpread).toBe(0);
    expect(globalGraph.display.scrollSpeed).toBe(2);
    expect(globalGraph.forces).toMatchObject({ stopAfter: 10, stopEnergy: 0.001 });
  });

  it("lets the site's options override the new ones", () => {
    const { globalGraph } = resolveGraphOptions({
      globalGraph: { zoom: false, maxZoomOut: 10, forces: { stopAfter: 0 } },
    });
    expect(globalGraph.zoom).toBe(false);
    expect(globalGraph.maxZoomOut).toBe(10);
    expect(globalGraph.forces.stopAfter).toBe(0);
    expect(globalGraph.forces.stopEnergy).toBe(0.001);
  });
});

describe("mergeGraphConfig", () => {
  const defaults: D3Config = {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1,
    fontSize: 0.6,
    removeTags: [],
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    display: defaultDisplayOptions,
    forces: defaultForceOptions,
  };

  it("keeps defaults for display and forces keys that are not overridden", () => {
    const merged = mergeGraphConfig(defaults, {
      depth: 2,
      display: { arrows: true },
      forces: { repelForce: 0 },
    });

    expect(merged.depth).toBe(2);
    expect(merged.display).toEqual({ ...defaults.display, arrows: true });
    expect(merged.forces).toEqual({ ...defaults.forces, repelForce: 0 });
  });

  it("returns the defaults when there are no overrides", () => {
    expect(mergeGraphConfig(defaults)).toEqual(defaults);
  });
});

describe("canvas size options", () => {
  it("reads numbers and bare numeric strings as pixels, and passes CSS lengths through", () => {
    expect(cssLength(400)).toBe("400px");
    expect(cssLength("320")).toBe("320px");
    expect(cssLength(" 90vw ")).toBe("90vw");
    expect(cssLength("min(80vw, 600px)")).toBe("min(80vw, 600px)");
  });

  it("ignores empty, non-positive and unsafe values", () => {
    expect(cssLength(undefined)).toBeUndefined();
    expect(cssLength("")).toBeUndefined();
    expect(cssLength(0)).toBeUndefined();
    expect(cssLength(-5)).toBeUndefined();
    expect(cssLength(Number.NaN)).toBeUndefined();
    expect(cssLength("10px; color: red")).toBeUndefined();
    expect(cssLength('1px" onload="x')).toBeUndefined();
  });

  it("builds an inline style only for the sizes that are set", () => {
    expect(sizeStyle({})).toBeUndefined();
    expect(sizeStyle({ height: 400 })).toBe("height: 400px");
    expect(sizeStyle({ width: "90vw", height: "85vh" })).toBe("width: 90vw; height: 85vh");
  });

  it("sizes the local graph box and the global graph container", () => {
    type VNode = { props: { class?: string; style?: string; children?: unknown } };
    const find = (node: unknown, cls: string): VNode | undefined => {
      if (!node || typeof node !== "object") return undefined;
      if (Array.isArray(node)) {
        for (const child of node) {
          const found = find(child, cls);
          if (found) return found;
        }
        return undefined;
      }
      const vnode = node as VNode;
      if (vnode.props?.class?.split(" ").includes(cls)) return vnode;
      return find(vnode.props?.children, cls);
    };
    const render = (opts: Parameters<typeof Graph>[0]) =>
      (Graph(opts) as unknown as (props: object) => unknown)({ displayClass: "", cfg: {} });

    const sized = render({
      localGraph: { height: 400 },
      globalGraph: { width: "90vw", height: "85vh" },
    });
    expect(find(sized, "graph-outer")!.props.style).toBe("height: 400px");
    expect(find(sized, "global-graph-container")!.props.style).toBe("width: 90vw; height: 85vh");

    const plain = render({});
    expect(find(plain, "graph-outer")!.props.style).toBeUndefined();
    expect(find(plain, "global-graph-container")!.props.style).toBeUndefined();
  });

  it("opens tapped and clicked nodes on the local graph and selects them first on the global graph", () => {
    type VNode = { props: { class?: string; "data-cfg"?: string; children?: unknown } };
    const cfgOf = (node: unknown, cls: string): D3Config | undefined => {
      if (!node || typeof node !== "object") return undefined;
      if (Array.isArray(node)) {
        for (const child of node) {
          const found = cfgOf(child, cls);
          if (found) return found;
        }
        return undefined;
      }
      const vnode = node as VNode;
      if (vnode.props?.class?.split(" ").includes(cls)) return JSON.parse(vnode.props["data-cfg"]!);
      return cfgOf(vnode.props?.children, cls);
    };
    const render = (opts: Parameters<typeof Graph>[0]) =>
      (Graph(opts) as unknown as (props: object) => unknown)({ displayClass: "", cfg: {} });

    const plain = render({});
    expect(cfgOf(plain, "graph-container")!.tapAction).toBe("open");
    expect(cfgOf(plain, "global-graph-container")!.tapAction).toBe("select");
    const swapped = render({
      localGraph: { tapAction: "select" },
      globalGraph: { tapAction: "open" },
    });
    expect(cfgOf(swapped, "graph-container")!.tapAction).toBe("select");
    expect(cfgOf(swapped, "global-graph-container")!.tapAction).toBe("open");
    // Clicks select on the global graph only, unless set.
    expect(cfgOf(plain, "graph-container")!.clickToNavigate).toBe(false);
    expect(cfgOf(plain, "global-graph-container")!.clickToNavigate).toBe(true);
    const clicks = render({ globalGraph: { clickToNavigate: false } });
    expect(cfgOf(clicks, "global-graph-container")!.clickToNavigate).toBe(false);
  });
});
