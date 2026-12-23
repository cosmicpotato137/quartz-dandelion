import { GraphOptions } from './components/index.js';
export { D3Config, Graph, GraphDisplayOptions, GraphForceOptions, PartialD3Config } from './components/index.js';
import { QuartzEmitterPlugin } from '@quartz-community/types';

interface ExternalLink {
    /** The link's URL, without its `#fragment`. */
    url: string;
    /** The link text, used as the node's label. */
    text: string;
}
/** External links of each page, keyed by full slug. Pages without any are left out. */
type ExternalLinksIndex = Record<string, ExternalLink[]>;
/**
 * The image to draw as each node that some page links to with an image inside the link, keyed by
 * the node's ID: a page's simplified slug, or an external link's URL without its `#fragment`.
 * Images are http(s) URLs, or paths from the site root without a leading slash.
 */
type LinkImagesIndex = Record<string, string>;
/**
 * Writes `static/graphExternalLinks.json` so the graph can draw a node for each external link,
 * `static/graphLinkImages.json` so it can draw a linked image as the node the link points to, and
 * `static/graphConfig.json`, the graph settings, for graphs drawn through the scripting API.
 * Quartz's link crawler only records internal links and not what is inside them, so the graph
 * collects these itself.
 */
declare const GraphExternalLinks: QuartzEmitterPlugin<Partial<GraphOptions>>;

export { type ExternalLink, type ExternalLinksIndex, GraphExternalLinks, GraphOptions, type LinkImagesIndex };
