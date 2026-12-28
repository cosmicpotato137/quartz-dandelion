// Stage 1a: turn the content index into the graph model, and set up the physics that lays it out.

import { getAllSegmentPrefixes, simplifySlug } from "@quartz-community/utils";
import { clamp, smoothstep } from "./math";
import { nodeRadius } from "./obsidian";

export interface ContentDetails {
  title?: string;
  links?: string[];
  tags?: string[];
}

export interface ExternalLink {
  url: string;
  text?: string;
}

/** A node as d3-force sees it: d3 fills in x, y, vx and vy, and fx/fy pin it while hovered or dragged. */
export interface GraphNode {
  id: string;
  text: string;
  external: boolean;
  tag: boolean;
  /**
   * URL of the image drawn as this node, from a link with an image inside it; unset for a plain
   * node. Relative to the site root unless it is an http(s) URL.
   */
  image?: string;
  /** World-space radius at zoom 1, from the number of links (and bigger for an image). */
  radius: number;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface GraphLink {
  source: GraphNode;
  target: GraphNode;
}

export interface GraphModel {
  nodes: GraphNode[];
  links: GraphLink[];
  /** "source\ntarget" for every link, including ones outside the visible neighbourhood. */
  linkKeys: Set<string>;
}

export interface GraphModelInput {
  /** Content index keyed by simplified slug. */
  data: Map<string, ContentDetails>;
  /** External links per page, keyed by the page's slug. */
  externalLinks: Record<string, ExternalLink[] | undefined>;
  /** Simplified slug of the current page. */
  slug: string;
  /** Link depth around `slug` to include, or -1 for every node. */
  depth: number;
  showTags: boolean;
  /**
   * Leave out every tag node, including tag pages that are part of the content and links to them
   * from page text. The current page is always kept, and on a tag page so are its links (see
   * `buildGraphModel`).
   */
  hideTags?: boolean;
  removeTags: string[];
  nodeSize: number;
  /** Image to draw as each node that a link with an image inside points to, keyed by node ID. */
  linkImages?: Record<string, string | undefined>;
  /** How much bigger a node with an image is than a plain one. Defaults to 1. */
  imageSize?: number;
}

export function buildGraphModel(input: GraphModelInput): GraphModel {
  const { data, externalLinks, slug, depth, removeTags, nodeSize } = input;
  const hideTags = input.hideTags === true;
  const showTags = input.showTags && !hideTags;
  const hidden = (id: string) => hideTags && id !== slug && id.startsWith("tags/");
  const links: { source: string; target: string }[] = [];
  const linkKeys = new Set<string>();
  const allTags = new Set<string>();
  // Hidden pages are dropped here, so nothing below can link to or from them.
  const validLinks = new Set([...data.keys()].filter((id) => !hidden(id)));

  function addLink(source: string, target: string) {
    const key = source + "\n" + target;
    if (source === target || linkKeys.has(key)) return;
    linkKeys.add(key);
    links.push({ source, target });
  }

  // A tag page's graph is about its tag, so it is drawn whether tags are shown, hidden or removed:
  // the tag is linked to every page its tag page lists (those tagged with it or with a tag nested
  // in it, as `a/b` is in `a`), and the tag index to every tag.
  const onTagIndex = slug === "tags/" || slug === "tags";
  const onTagPage = !onTagIndex && slug.startsWith("tags/");

  data.forEach((details, source) => {
    if (!validLinks.has(source)) return;
    for (const out of details.links ?? []) {
      const dest = simplifySlug(out);
      if (validLinks.has(dest)) addLink(source, dest);
    }
    for (const tag of details.tags ?? []) {
      const tagSlug = simplifySlug("tags/" + tag);
      if (showTags && !removeTags.includes(tag)) {
        allTags.add(tagSlug);
        addLink(source, tagSlug);
      }
      if (onTagIndex && !removeTags.includes(tag)) {
        addLink(slug, tagSlug);
      } else if (
        onTagPage &&
        getAllSegmentPrefixes(tag).some((prefix) => simplifySlug("tags/" + prefix) === slug)
      ) {
        addLink(source, slug);
      }
    }
  });

  // External links are keyed by their URL, which can never clash with a slug.
  const externalTitles = new Map<string, string>();
  for (const key in externalLinks) {
    const source = simplifySlug(key);
    if (!validLinks.has(source)) continue;
    for (const ext of externalLinks[key] ?? []) {
      if (!ext || typeof ext.url !== "string") continue;
      if (!externalTitles.has(ext.url)) externalTitles.set(ext.url, ext.text || ext.url);
      addLink(source, ext.url);
    }
  }

  // Like Obsidian, node size reflects every link a note has, not just those in view.
  const weights = new Map<string, number>();
  for (const l of links) {
    weights.set(l.source, (weights.get(l.source) ?? 0) + 1);
    weights.set(l.target, (weights.get(l.target) ?? 0) + 1);
  }

  const neighbourhood = new Set<string>();
  if (depth >= 0) {
    let queue = [slug];
    const seen = new Set([slug]);
    for (let d = 0; d <= depth && queue.length > 0; d++) {
      const next: string[] = [];
      for (const cur of queue) {
        neighbourhood.add(cur);
        for (const l of links) {
          if (l.source === cur && !seen.has(l.target)) {
            seen.add(l.target);
            next.push(l.target);
          }
          if (l.target === cur && !seen.has(l.source)) {
            seen.add(l.source);
            next.push(l.source);
          }
        }
      }
      queue = next;
    }
  } else {
    validLinks.forEach((id) => neighbourhood.add(id));
    allTags.forEach((id) => neighbourhood.add(id));
    externalTitles.forEach((_text, url) => neighbourhood.add(url));
    // A tag page that is no page of the content and no shown tag still has its tag drawn.
    if (onTagIndex || onTagPage) {
      neighbourhood.add(slug);
      for (const l of links) {
        if (l.source === slug) neighbourhood.add(l.target);
        if (l.target === slug) neighbourhood.add(l.source);
      }
    }
  }

  const linkImages = input.linkImages ?? {};
  const imageSize = input.imageSize ?? 1;
  const imageOf = (id: string) => {
    const image = Object.prototype.hasOwnProperty.call(linkImages, id) ? linkImages[id] : undefined;
    return typeof image === "string" && image !== "" ? image : undefined;
  };

  // Positions are left unset so d3 lays the nodes out in a spiral around the centre.
  const nodes: GraphNode[] = [];
  const nodeMap = new Map<string, GraphNode>();
  neighbourhood.forEach((id) => {
    const external = externalTitles.has(id);
    const tag = !external && id.startsWith("tags/");
    const text = external
      ? (externalTitles.get(id) ?? id)
      : id === "tags/"
        ? data.get(id)?.title || "Tags"
        : tag
          ? "#" + id.substring(5)
          : data.get(id)?.title || id;
    const image = imageOf(id);
    const radius = nodeRadius(weights.get(id) ?? 0, nodeSize);
    const node: GraphNode = {
      id,
      text,
      external,
      tag,
      radius: image ? radius * imageSize : radius,
    };
    if (image) node.image = image;
    nodes.push(node);
    nodeMap.set(id, node);
  });

  const graphLinks: GraphLink[] = [];
  for (const l of links) {
    const source = nodeMap.get(l.source);
    const target = nodeMap.get(l.target);
    if (source && target) graphLinks.push({ source, target });
  }

  return { nodes, links: graphLinks, linkKeys };
}

export interface SimulationForces {
  centreStrength: number;
  chargeStrength: number;
  linkStrength: number;
  linkDistance: number;
  /**
   * How far apart the layout puts nodes, as a fraction of the plain layout: repulsion and
   * collision are scaled to match `linkDistance` (the caller scales that), so the layout keeps its
   * shape at this size. 1 when left out.
   */
  lengthScale?: number;
}

/** Shortens a link's rest length around the pointer without bypassing the other physics forces. */
export function pulledLinkDistance(
  baseDistance: number,
  pull: number,
  sourceWeight: number,
  targetWeight: number,
): number {
  return baseDistance * (1 - pull * Math.max(sourceWeight, targetWeight));
}

/**
 * The groups the physics runs in: while a node is hovered, its neighbourhood (`focusIds`, the
 * hovered node and its direct neighbours) and everything else; otherwise every node together.
 * Empty groups are dropped.
 */
export function focusGroups(nodes: GraphNode[], focusIds: Set<string>): GraphNode[][] {
  if (focusIds.size === 0) return [nodes];
  const focus: GraphNode[] = [];
  const rest: GraphNode[] = [];
  for (const node of nodes) (focusIds.has(node.id) ? focus : rest).push(node);
  return [focus, rest].filter((group) => group.length > 0);
}

/**
 * Spring strength for each link. Like d3's default, a link is weaker the more links its busier
 * end has (1 / the smaller degree), scaled by `linkStrength`. While a node is hovered, links
 * between its neighbourhood and the rest get no spring, and degrees count only the links that
 * still have one, so each group settles as if the other weren't there.
 */
export function groupedLinkStrengths(
  links: GraphLink[],
  focusIds: Set<string>,
  linkStrength: number,
): number[] {
  const active = links.map(
    (l) => focusIds.size === 0 || focusIds.has(l.source.id) === focusIds.has(l.target.id),
  );
  const degree = new Map<string, number>();
  links.forEach((l, i) => {
    if (!active[i]) return;
    degree.set(l.source.id, (degree.get(l.source.id) ?? 0) + 1);
    degree.set(l.target.id, (degree.get(l.target.id) ?? 0) + 1);
  });
  return links.map((l, i) =>
    active[i]
      ? linkStrength / Math.min(degree.get(l.source.id) ?? 1, degree.get(l.target.id) ?? 1)
      : 0,
  );
}

/** A d3 force: called each tick, and handed the simulation's nodes when it is added. */
interface Force {
  (alpha: number): void;
  initialize?: (nodes: GraphNode[], random: () => number) => void;
}

/** A pairwise d3 force that only acts between nodes in the same group. */
export interface PartitionedForce extends Force {
  setGroups(groups: GraphNode[][] | null): void;
}

/**
 * Runs a separate copy of a pairwise force (repulsion, collision) inside each group, so nodes in
 * different groups never act on each other. With no groups set, one copy covers every node.
 */
export function partitionedForce(make: () => Force): PartitionedForce {
  let all: GraphNode[] = [];
  let groups: GraphNode[][] | null = null;
  let random: () => number = Math.random;
  let parts: Force[] = [];

  function rebuild() {
    parts = (groups ?? [all]).map((group) => {
      const part = make();
      part.initialize?.(group, random);
      return part;
    });
  }

  const force = ((alpha: number) => {
    for (const part of parts) part(alpha);
  }) as PartitionedForce;
  force.initialize = (nodes, rand) => {
    all = nodes;
    if (rand) random = rand;
    rebuild();
  };
  force.setGroups = (next) => {
    groups = next;
    rebuild();
  };
  return force;
}

/** The pull towards the centre, which follows the mouse for the hovered group. */
export interface CentreForce extends Force {
  /**
   * While `focusIds` has any nodes, pull them towards `centre` instead of the origin. An empty
   * set, or no centre, pulls every node towards the origin again.
   */
  setFocus(focusIds: Set<string>, centre: [number, number] | null): void;
}

/**
 * Pulls each node towards its target, the same way as d3's forceX and forceY together: the
 * hovered group towards the point under the mouse, everything else towards the origin. Each node
 * is pulled on its own, so the two groups still don't act on each other.
 */
export function centreForce(strength: number): CentreForce {
  let nodes: GraphNode[] = [];
  let focusIds = new Set<string>();
  let centre: [number, number] | null = null;

  const force = ((alpha: number) => {
    const k = strength * alpha;
    for (const node of nodes) {
      const target = centre !== null && focusIds.has(node.id) ? centre : null;
      node.vx = (node.vx ?? 0) + ((target ? target[0] : 0) - (node.x ?? 0)) * k;
      node.vy = (node.vy ?? 0) + ((target ? target[1] : 0) - (node.y ?? 0)) * k;
    }
  }) as CentreForce;
  force.initialize = (all) => {
    nodes = all;
  };
  force.setFocus = (ids, point) => {
    focusIds = ids;
    centre =
      ids.size > 0 && point && Number.isFinite(point[0]) && Number.isFinite(point[1])
        ? point
        : null;
  };
  return force;
}

/**
 * How much of its motion a group keeps `elapsed` ms after a hover began: all of it for `hold` ms,
 * then easing smoothly down to none over the next `fade` ms, after which the group stands still.
 */
export function settleFactor(elapsed: number, hold: number, fade: number): number {
  if (!(elapsed > hold)) return 1;
  if (!(fade > 0)) return 0;
  return 1 - smoothstep(hold, hold + fade, elapsed);
}

/** Slows the hovered group and the rest down separately, so each can come to a stop on its own. */
export interface SettleForce extends Force {
  /**
   * Scale the velocity of the nodes in `focusIds` by `focus` and of every other node by `rest`
   * each tick, after the other forces: 1 leaves the physics alone and 0 holds a node still.
   */
  setFactors(focusIds: Set<string>, focus: number, rest: number): void;
}

/** Runs last, so it scales the velocity the other forces gave each node this tick. */
export function settleForce(): SettleForce {
  let nodes: GraphNode[] = [];
  let focusIds = new Set<string>();
  let focus = 1;
  let rest = 1;

  const force = ((_alpha: number) => {
    if (focus === 1 && rest === 1) return;
    for (const node of nodes) {
      const k = focusIds.has(node.id) ? focus : rest;
      node.vx = (node.vx ?? 0) * k;
      node.vy = (node.vy ?? 0) * k;
    }
  }) as SettleForce;
  force.initialize = (all) => {
    nodes = all;
  };
  force.setFactors = (ids, focusFactor, restFactor) => {
    focusIds = ids;
    focus = clamp(focusFactor, 0, 1);
    rest = clamp(restFactor, 0, 1);
  };
  return force;
}

/** World-space box: left, top, right, bottom. */
export type Box = [number, number, number, number];

/** A force that nudges nodes towards where they should be; see `nudgeForce`. */
interface NudgeForce extends Force {
  /** Whether any node is further than `tolerance` from where it should be. */
  outside(tolerance?: number): boolean;
}

/**
 * Moves each node `strength` of `offset(node)` (from where it is to where it should be; zero leaves
 * it be) per tick, while `active()`. It isn't scaled by alpha, so, run after `settleForce`, it
 * still works once the rest of the physics has been brought to a stop. `beyond` says whether an
 * offset is further than a tolerance, for `outside`.
 */
function nudgeForce(
  strength: number,
  active: () => boolean,
  offset: (node: GraphNode) => [number, number],
  beyond: (dx: number, dy: number, tolerance: number) => boolean,
): NudgeForce {
  let nodes: GraphNode[] = [];
  const force = ((_alpha: number) => {
    if (!active()) return;
    for (const node of nodes) {
      const [dx, dy] = offset(node);
      if (dx !== 0) node.vx = (node.vx ?? 0) + dx * strength;
      if (dy !== 0) node.vy = (node.vy ?? 0) + dy * strength;
    }
  }) as NudgeForce;
  force.initialize = (all) => {
    nodes = all;
  };
  force.outside = (tolerance = 0) => {
    if (!active()) return false;
    for (const node of nodes) {
      const [dx, dy] = offset(node);
      if (beyond(dx, dy, tolerance)) return true;
    }
    return false;
  };
  return force;
}

/** Keeps the hovered group, bar pinned nodes, inside a box. */
export interface BoundsForce extends NudgeForce {
  /** Confine the nodes in `focusIds` to `box`; no box (or no IDs) confines nothing. */
  setBounds(focusIds: Set<string>, box: Box | null): void;
}

/**
 * Pushes each confined node that has strayed outside the box back towards it, by `strength` of the
 * distance per tick (see `nudgeForce`).
 */
export function boundsForce(strength = 0.25): BoundsForce {
  let focusIds = new Set<string>();
  let box: Box | null = null;
  // How far the node last passed to `excess` is outside the box; reused, as it runs every tick.
  const ex: [number, number] = [0, 0];

  const excess = (node: GraphNode): [number, number] => {
    ex[0] = 0;
    ex[1] = 0;
    if (!box || node.fx != null || !focusIds.has(node.id)) return ex;
    const x = node.x ?? 0;
    const y = node.y ?? 0;
    ex[0] = clamp(x, box[0], box[2]) - x;
    ex[1] = clamp(y, box[1], box[3]) - y;
    return ex;
  };

  const force = nudgeForce(
    strength,
    () => box !== null,
    excess,
    (dx, dy, tolerance) => Math.abs(dx) > tolerance || Math.abs(dy) > tolerance,
  ) as BoundsForce;
  force.setBounds = (ids, next) => {
    focusIds = ids;
    box =
      ids.size > 0 &&
      next &&
      next.every(Number.isFinite) &&
      next[0] <= next[2] &&
      next[1] <= next[3]
        ? next
        : null;
  };
  return force;
}

/** A layout size (see `SimulationForces.lengthScale`): 1 unless a positive number. */
export function validScale(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 1;
}

/** Holds nodes still: see `freezeForce`. */
export interface FreezeForce extends Force {
  /** Hold the nodes in `still` where they are; an empty set lets every node move. */
  setStill(still: Set<GraphNode>): void;
}

/**
 * Runs last, after every other force, and takes away all the velocity they gave the nodes held
 * still, so those nodes stay exactly where they are while they still push and pull on the rest.
 */
export function freezeForce(): FreezeForce {
  let still = new Set<GraphNode>();
  const force = ((_alpha: number) => {
    still.forEach((node) => {
      node.vx = 0;
      node.vy = 0;
    });
  }) as FreezeForce;
  force.setStill = (next) => {
    still = next;
  };
  return force;
}

/** Repulsion from nodes held still; see `stillCharge`. */
export interface StillChargeForce extends Force {
  /**
   * Push each node in `targets` away from the nodes in `still`, which must not move until this is
   * called again. No still nodes pushes nothing.
   */
  setNodes(targets: GraphNode[], still: GraphNode[]): void;
  /** Changes the push's strength and least distance; they apply from the next `setNodes`. */
  setStrength(strength: number, distanceMin: number): void;
}

// A quadtree cell as d3 builds it, with the charge totals `stillCharge` keeps on it.
interface ChargeQuad {
  length?: number;
  data: GraphNode;
  next?: ChargeQuad;
  [child: number]: ChargeQuad | undefined;
  x: number;
  y: number;
  value: number;
}

/**
 * The push d3's forceManyBody (Barnes-Hut, the default theta of 0.9, no greatest distance) would
 * give `targets` from nodes held still, of the same `strength` and with the same `distanceMin`.
 * Since those nodes don't move, their quadtree is built only when they change, so a graph much
 * bigger than the part being simulated costs little more than that part each tick. With it, nodes
 * near the edge of the simulated part are pushed as they were when the whole graph was simulated,
 * so they don't drift out towards the still ones (or, with the pull to the centre, all drift in).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function stillCharge(d3: any, strength: number, distanceMin: number): StillChargeForce {
  const theta2 = 0.81;
  let min2 = distanceMin * distanceMin;
  let targets: GraphNode[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let tree: any = null;
  let random: () => number = Math.random;
  // The node `apply` is pushing, and the alpha it is pushed with; set before each visit.
  let node: GraphNode | null = null;
  let alpha = 0;

  const jiggle = () => (random() - 0.5) * 1e-6;

  function accumulate(quad: ChargeQuad) {
    let total = 0;
    if (quad.length) {
      let weight = 0;
      let x = 0;
      let y = 0;
      for (let i = 0; i < 4; i++) {
        const q = quad[i];
        const c = q ? Math.abs(q.value) : 0;
        if (q && c) {
          total += q.value;
          weight += c;
          x += c * q.x;
          y += c * q.y;
        }
      }
      quad.x = x / weight;
      quad.y = y / weight;
    } else {
      let q: ChargeQuad | undefined = quad;
      quad.x = quad.data.x ?? 0;
      quad.y = quad.data.y ?? 0;
      do total += strength;
      while ((q = q.next));
    }
    quad.value = total;
  }

  function apply(quad: ChargeQuad, x1: number, _y1: number, x2: number): boolean {
    if (!quad.value || !node) return true;
    let x = quad.x - (node.x ?? 0);
    let y = quad.y - (node.y ?? 0);
    const w = x2 - x1;
    let l = x * x + y * y;
    // Far enough away to count the whole cell as one charge at its centre.
    if ((w * w) / theta2 < l) {
      if (x === 0) ((x = jiggle()), (l += x * x));
      if (y === 0) ((y = jiggle()), (l += y * y));
      if (l < min2) l = Math.sqrt(min2 * l);
      node.vx = (node.vx ?? 0) + (x * quad.value * alpha) / l;
      node.vy = (node.vy ?? 0) + (y * quad.value * alpha) / l;
      return true;
    }
    if (quad.length) return false;
    if (x === 0) ((x = jiggle()), (l += x * x));
    if (y === 0) ((y = jiggle()), (l += y * y));
    if (l < min2) l = Math.sqrt(min2 * l);
    let q: ChargeQuad | undefined = quad;
    do {
      const k = (strength * alpha) / l;
      node.vx = (node.vx ?? 0) + x * k;
      node.vy = (node.vy ?? 0) + y * k;
    } while ((q = q.next));
    return false;
  }

  const force = ((a: number) => {
    if (!tree) return;
    alpha = a;
    for (const target of targets) {
      node = target;
      tree.visit(apply);
    }
    node = null;
  }) as StillChargeForce;
  force.initialize = (_nodes, rand) => {
    if (rand) random = rand;
  };
  force.setStrength = (nextStrength, nextDistanceMin) => {
    strength = nextStrength;
    min2 = nextDistanceMin * nextDistanceMin;
  };
  force.setNodes = (nextTargets, still) => {
    targets = still.length > 0 ? nextTargets : [];
    tree =
      still.length > 0
        ? d3
            .quadtree(
              still,
              (d: GraphNode) => d.x ?? 0,
              (d: GraphNode) => d.y ?? 0,
            )
            .visitAfter(accumulate)
        : null;
  };
  return force;
}

/** A neighbour's place round the hovered node: the angle it sits at, and which ring (0 is inner). */
export interface RingSlot {
  angle: number;
  ring: number;
}

/** One ring of spread neighbours: its radius and how many neighbours sit on it. */
export interface Ring {
  radius: number;
  count: number;
}

/** What `planRings` needs to know, all distances in layout pixels from the hub. */
export interface RingRoom {
  /** Least radius: rings stay clear of the hub. */
  inner: number;
  /** Furthest radius at which neighbours are still shown in full with the hub in view. */
  shown: number;
  /** Least radius past `shown` at which neighbours are out of sight (0: as near as `spacing` allows). */
  hidden: number;
  /** Least distance between two neighbours anywhere, so they stand apart once scrolled to. */
  spacing: number;
  /** How many neighbours fit round a ring of radius `r` with room to spare as it looks with the hub in view. */
  fits(r: number): number;
  /**
   * Least radius for the next ring out from one of radius `r`, so the two stand apart as they look
   * with the hub in view. Left out: `spacing` further out.
   */
  next?(r: number): number;
}

/**
 * Rings to spread `count` neighbours on. If they all fit round one ring within `shown`, that ring,
 * as small as fits them (but at least `inner`). Otherwise rings in view: one at `shown`, and inside
 * it as many more as fit between it and `inner`, each as far in from the next as `next` asks (and
 * at least `spacing`). They fill from the innermost out, each with as many as fit round it, so the
 * neighbours stay as near the hub as they can. Any left over go on rings further out, out of sight
 * until they are scrolled to: the first past both `hidden` and a `spacing` beyond `shown`, each
 * `spacing` further out, with neighbours `spacing` apart round them.
 */
export function planRings(count: number, room: RingRoom): Ring[] {
  const { inner, spacing } = room;
  if (!(count >= 1) || !(spacing > 0) || !Number.isFinite(inner + room.shown + spacing)) return [];
  const lo = Math.max(inner, 0);
  const shown = Math.max(room.shown, lo);
  const fits = (r: number) => Math.max(1, Math.floor(room.fits(r)) || 0);
  if (fits(shown) >= count) {
    // The smallest ring that fits them all; `fits` grows with the radius.
    let a = lo;
    let b = shown;
    if (fits(a) >= count) return [{ radius: a, count }];
    for (let i = 0; i < 30; i++) {
      const mid = (a + b) / 2;
      if (fits(mid) >= count) b = mid;
      else a = mid;
    }
    return [{ radius: b, count }];
  }
  const next = (r: number) => {
    const out = room.next ? room.next(r) : NaN;
    return Math.max(r + spacing, Number.isFinite(out) ? out : 0);
  };
  // The rings in view, from `shown` inwards: each the furthest out whose next ring is still within
  // the one outside it; `next` grows with the radius.
  const inView = [shown];
  for (;;) {
    const outer = inView[inView.length - 1]!;
    if (next(lo) > outer) break;
    let a = lo;
    let b = outer;
    for (let i = 0; i < 30; i++) {
      const mid = (a + b) / 2;
      if (next(mid) <= outer) a = mid;
      else b = mid;
    }
    inView.push(a);
  }
  const rings: Ring[] = [];
  let left = count;
  for (let i = inView.length - 1; i >= 0 && left > 0; i--) {
    const n = Math.min(left, fits(inView[i]!));
    rings.push({ radius: inView[i]!, count: n });
    left -= n;
  }
  let r = Math.max(shown + spacing, room.hidden || 0);
  while (left > 0) {
    const n = Math.min(left, Math.max(1, Math.floor((2 * Math.PI * r) / spacing)));
    rings.push({ radius: r, count: n });
    left -= n;
    r += spacing;
  }
  return rings;
}

/**
 * Evenly spaced places round `hub` for `neighbours` on rings holding `counts` of them (inner ring
 * first), in the order they already sit around it and turned to where they are, so each moves as
 * little as it can. The rings' neighbours are interleaved round the hub, every ring's spread evenly
 * round it, so none sits straight behind one on another ring.
 */
export function ringSlots(
  hub: { x?: number; y?: number },
  neighbours: GraphNode[],
  counts: number[],
): Map<string, RingSlot> {
  const slots = new Map<string, RingSlot>();
  const n = neighbours.length;
  if (n === 0) return slots;
  const hx = hub.x ?? 0;
  const hy = hub.y ?? 0;
  const around = neighbours
    .map((node) => ({ id: node.id, theta: Math.atan2((node.y ?? 0) - hy, (node.x ?? 0) - hx) }))
    .sort((a, b) => a.theta - b.theta);
  // Each ring's places, as fractions of a turn: evenly spaced round it, the rings offset from one
  // another. Taken in order round the hub, they are the neighbours' places.
  const rings = counts.filter((c) => c > 0);
  const total = rings.reduce((sum, c) => sum + c, 0);
  const places: { at: number; ring: number }[] = [];
  rings.forEach((c, ring) => {
    for (let t = 0; t < c; t++) places.push({ at: (t + (ring + 0.5) / rings.length) / c, ring });
  });
  // Neighbours beyond the planned places share the last ring's.
  for (let t = total; t < n; t++)
    places.push({ at: (t - total + 0.5) / Math.max(n - total, 1), ring: rings.length - 1 });
  places.sort((a, b) => a.at - b.at);
  // Turn the places by the circular mean of how far each neighbour is from its own.
  let sx = 0;
  let sy = 0;
  around.forEach((a, i) => {
    const place = 2 * Math.PI * places[i]!.at;
    sx += Math.cos(a.theta - place);
    sy += Math.sin(a.theta - place);
  });
  const start = Math.hypot(sx, sy) > 1e-9 ? Math.atan2(sy, sx) : 0;
  around.forEach((a, i) => {
    slots.set(a.id, {
      angle: start + 2 * Math.PI * places[i]!.at,
      ring: Math.max(places[i]!.ring, 0),
    });
  });
  return slots;
}

/** Spreads the hovered node's neighbours evenly round it. */
export interface RingForce extends NudgeForce {
  /**
   * Draw each node in `slots` towards its place round `hub`, `radii[slot.ring]` world units away.
   * No hub or no slots spreads nothing.
   */
  setRing(hub: GraphNode | null, slots: Map<string, RingSlot> | null, radii: number[]): void;
}

/**
 * Pulls each spread node towards its place by `strength` of the distance per tick. Like
 * `boundsForce`, it is a `nudgeForce`, so the ring still forms once the rest of the physics has
 * stopped. Pinned nodes are left where they are.
 */
export function ringForce(strength = 0.1): RingForce {
  let hub: GraphNode | null = null;
  let slots: Map<string, RingSlot> | null = null;
  let radii: number[] = [];
  // How far the node last passed to `offset` is from its place; reused, as it runs every tick.
  const off: [number, number] = [0, 0];

  const offset = (node: GraphNode): [number, number] => {
    off[0] = 0;
    off[1] = 0;
    const slot = hub && slots && node.fx == null ? slots.get(node.id) : undefined;
    if (!slot || !hub) return off;
    const r = radii[slot.ring] ?? radii[0] ?? 0;
    off[0] = (hub.x ?? 0) + Math.cos(slot.angle) * r - (node.x ?? 0);
    off[1] = (hub.y ?? 0) + Math.sin(slot.angle) * r - (node.y ?? 0);
    return off;
  };

  const force = nudgeForce(
    strength,
    () => hub !== null && slots !== null,
    offset,
    (dx, dy, tolerance) => Math.hypot(dx, dy) > tolerance,
  ) as RingForce;
  force.setRing = (nextHub, nextSlots, nextRadii) => {
    const ok =
      nextHub &&
      nextSlots &&
      nextSlots.size > 0 &&
      nextRadii.length > 0 &&
      nextRadii.every((r) => Number.isFinite(r) && r >= 0);
    hub = ok ? nextHub : null;
    slots = ok ? nextSlots : null;
    radii = ok ? nextRadii : [];
  };
  return force;
}

/**
 * Same forces as Obsidian's graph worker: x/y pull towards the centre, many-body repulsion between
 * every node, link springs scaled from d3's degree-based default, and collision.
 *
 * `simulation.isolate(focusIds)` splits the physics while a node is hovered: repulsion, collision
 * and link springs then act only within the hovered neighbourhood and only within the rest, never
 * between the two. An empty set joins everything back together. `simulation.isolate(focusIds,
 * false)`, for dragging, marks the neighbourhood for the forces below but leaves every force
 * acting across the whole graph, so links to the rest stay springs and pull it along.
 *
 * `simulation.focusCentre(point)` moves the centre the hovered neighbourhood is pulled towards
 * (in world coordinates); the rest is still pulled towards the origin. The hovered node itself is
 * pinned by the caller (fx/fy), so these forces never move it: it only pushes and pulls its
 * neighbours, which settle around it.
 *
 * `simulation.settle(focus, rest)` damps the hovered neighbourhood and the rest separately (see
 * `settleForce`), so each can be brought to a stop on its own schedule.
 *
 * `simulation.focusBounds(box, ids)` keeps the nodes in `ids` inside a world-space box (see
 * `boundsForce`), and `simulation.focusOutOfBounds(tolerance)` says whether any of them is outside.
 *
 * `simulation.focusRing(hub, slots, radii)` spreads the hovered node's neighbours evenly round it
 * (see `ringForce`), and `simulation.focusOffRing(tolerance)` says whether any is out of place.
 *
 * `simulation.freeze(ids)` holds the nodes in `ids` still, so only the rest is simulated: still
 * nodes are left out of repulsion and collision between moving nodes and their links to one
 * another go slack, while they still push on the moving nodes (`stillCharge`) and their links to
 * moving nodes still pull those along. The hovered or dragged neighbourhood and pinned nodes are
 * never held, whatever `ids` says. Null or an empty set lets every node move again.
 *
 * `simulation.lengthScale(s)` lays the graph out `s` times the plain layout's size (see
 * `SimulationForces.lengthScale`).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createSimulation(d3: any, model: GraphModel, forces: SimulationForces) {
  let strengths = groupedLinkStrengths(model.links, new Set(), forces.linkStrength);
  // The layout's size against the plain layout (see `lengthScale`): repulsion falls off with
  // distance, so it scales with its square to balance links scaled by `scale`.
  let scale = validScale(forces.lengthScale);
  const chargeStrength = () => forces.chargeStrength * scale * scale;
  const linkSpring = d3
    .forceLink(model.links)
    .distance(forces.linkDistance)
    .strength((_link: GraphLink, i: number) => strengths[i]);
  const charge = partitionedForce(() =>
    d3
      .forceManyBody()
      .strength(chargeStrength())
      .distanceMin(30 * scale),
  );
  const centre = centreForce(forces.centreStrength);
  let focus = new Set<string>();
  const collide = partitionedForce(() =>
    d3.forceCollide((d: GraphNode) => Math.max(60 * scale, d.radius)).strength(0.5),
  );
  const pushFromStill = stillCharge(d3, chargeStrength(), 30 * scale);
  const settle = settleForce();
  const ring = ringForce();
  const bounds = boundsForce();
  // What `focusBounds` confines when given no IDs; shared, as it is cleared every frame.
  const noIds = new Set<string>();
  const hold = freezeForce();
  // The IDs the forces are currently split around (empty: not split).
  let split = new Set<string>();
  // The IDs the caller asked to hold still (see `freeze`).
  let frozen = new Set<string>();

  // d3 runs forces in the order they were added, so settling goes after the forces it damps, and
  // the ring and bounds after that, so they still apply once a group has been settled. Holding
  // nodes still goes last of all, so nothing moves them.
  const simulation = d3
    .forceSimulation(model.nodes)
    .force("charge", charge)
    .force("stillCharge", pushFromStill)
    .force("centre", centre)
    .force("link", linkSpring)
    .force("collide", collide)
    .force("settle", settle)
    .force("ring", ring)
    .force("bounds", bounds)
    .force("hold", hold);

  // Splits the pairwise forces and link springs around `split`, among the nodes not held still.
  function regroup() {
    const still = new Set<GraphNode>();
    if (frozen.size > 0) {
      for (const node of model.nodes) {
        if (frozen.has(node.id) && !focus.has(node.id) && node.fx == null) still.add(node);
      }
    }
    const moving = still.size > 0 ? model.nodes.filter((n) => !still.has(n)) : model.nodes;
    const groups = focusGroups(moving, split);
    charge.setGroups(groups);
    collide.setGroups(groups);
    // The still nodes push on the group that isn't the hovered neighbourhood (or on everything
    // moving when there is no split), as they would if they were simulated with it.
    const pushed = split.size > 0 ? moving.filter((n) => !split.has(n.id)) : moving;
    pushFromStill.setNodes(pushed, [...still]);
    hold.setStill(still);
    strengths = groupedLinkStrengths(model.links, split, forces.linkStrength);
    // A link between two still nodes has nothing to move.
    if (still.size > 0) {
      model.links.forEach((l, i) => {
        if (still.has(l.source) && still.has(l.target)) strengths[i] = 0;
      });
    }
    // d3 caches link strengths when they're set, so hand it the new ones.
    linkSpring.strength((_link: GraphLink, i: number) => strengths[i]);
  }

  /** Takes ownership of `focusIds`: the caller must not change the set afterwards. */
  simulation.isolate = (focusIds: Set<string>, apart = true) => {
    focus = focusIds;
    // Until the first focusCentre call, the hovered group stays pulled towards the origin.
    centre.setFocus(focus, null);
    // A new split starts with both groups moving freely.
    settle.setFactors(focus, 1, 1);
    const next = apart ? focusIds : new Set<string>();
    // Rebuilding re-initialises every pairwise force, so skip it when the split is unchanged
    // (e.g. a press or release that doesn't change what is hovered), unless nodes are held
    // still: the neighbourhood is never held, so a new one changes which nodes move.
    if (frozen.size === 0 && next.size === split.size && [...next].every((id) => split.has(id))) {
      return;
    }
    split = next;
    regroup();
  };
  /** Takes ownership of `ids`: the caller must not change the set afterwards. */
  simulation.freeze = (ids: Set<string> | null) => {
    const next = ids ?? new Set<string>();
    if (next.size === 0 && frozen.size === 0) return;
    frozen = next;
    regroup();
  };
  simulation.focusCentre = (point: [number, number] | null) => {
    centre.setFocus(focus, point);
  };
  simulation.settle = (focusFactor: number, restFactor: number) => {
    settle.setFactors(focus, focusFactor, restFactor);
  };
  simulation.focusBounds = (next: Box | null, ids: Set<string> = noIds) => {
    bounds.setBounds(ids, next);
  };
  simulation.focusOutOfBounds = (tolerance = 0) => bounds.outside(tolerance);
  /**
   * Lays the graph out `next` times the size of the plain layout: repulsion and collision change
   * to match. The caller scales the link distances to match (their rest lengths are its own).
   */
  simulation.lengthScale = (next: number) => {
    const s = validScale(next);
    if (s === scale) return;
    scale = s;
    pushFromStill.setStrength(chargeStrength(), 30 * scale);
    // Rebuilding the pairwise forces makes new repulsion and collision at the new size.
    regroup();
  };
  simulation.focusRing = (
    hub: GraphNode | null,
    slots: Map<string, RingSlot> | null,
    radii: number[],
  ) => {
    ring.setRing(hub, slots, radii);
  };
  simulation.focusOffRing = (tolerance = 0) => ring.outside(tolerance);
  return simulation;
}
