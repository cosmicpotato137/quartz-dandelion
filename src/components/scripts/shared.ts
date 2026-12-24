// Shared by the build (the Graph component and the emitter) and the graph's browser script.

import type { GraphDisplayOptions, GraphForceOptions } from "./obsidian";

/** Where the emitter writes the external links, relative to the output directory. */
export const externalLinksSlug = "static/graphExternalLinks";

/**
 * Where the emitter writes the local and global graph settings (as the Graph component draws them
 * with), relative to the output directory: graphs drawn through the scripting API can start from
 * them, so they look and behave exactly like the site's own.
 */
export const graphConfigSlug = "static/graphConfig";

/** Where the emitter writes the link images, relative to the output directory. */
export const linkImagesSlug = "static/graphLinkImages";

/** Graph settings: the plain options, plus the `display` and `forces` groups. */
export interface GraphSettings {
  display: GraphDisplayOptions;
  forces: GraphForceOptions;
}

/** Graph settings to lay over `C`: any of its options, and any keys of each group. */
export type GraphSettingsOverrides<C extends GraphSettings> = Partial<
  Omit<C, "display" | "forces">
> & {
  display?: Partial<GraphDisplayOptions>;
  forces?: Partial<GraphForceOptions>;
};

/** `overrides` over `defaults`: options replaced, and `display` and `forces` merged key by key. */
export function mergeGraphConfig<C extends GraphSettings>(
  defaults: C,
  overrides?: GraphSettingsOverrides<C>,
): C {
  return {
    ...defaults,
    ...overrides,
    display: { ...defaults.display, ...overrides?.display },
    forces: { ...defaults.forces, ...overrides?.forces },
  };
}
