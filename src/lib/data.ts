import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { u } from './url';

export type ListingEntry = CollectionEntry<'listings'>;

/**
 * View over a listing entry: the directory path provides slug and type,
 * and the media files (icon.*, gallery-*) are detected from the directory.
 */
export type ListingType = 'connector' | 'blueprint' | 'solution-accelerator';

/** Display label of a listing type. */
export const TYPE_LABELS: Record<ListingType, string> = {
  connector: 'Connector',
  blueprint: 'Blueprint',
  'solution-accelerator': 'Solution accelerator',
};

export interface Listing extends ListingEntry['data'] {
  slug: string;
  type: ListingType[];
  icon: string | null;
  gallery: string[];
  entry: ListingEntry;
}

const CONTENT_DIR = join(process.cwd(), 'src', 'content', 'listings');
const TYPE_DIRS: Record<string, ListingType> = {
  connectors: 'connector',
  blueprints: 'blueprint',
  'solution-accelerators': 'solution-accelerator',
};

function toListing(entry: ListingEntry): Listing {
  // entry.id from the glob loader: "<typeDir>/<slug>/listing"
  const [typeDir, slug] = entry.id.split('/');
  const dir = join(CONTENT_DIR, typeDir, slug);
  const files = existsSync(dir) ? readdirSync(dir) : [];
  const icon = files.find((f) => /^icon\.(png|jpe?g|gif|svg|webp)$/i.test(f)) ?? null;
  // gallery-bpmn-* are pre-rendered process previews
  // and lead the carousel; the numbered AppDirect screenshots follow.
  const gallery = files
    .filter((f) => /^gallery-(?:\d+|bpmn-\d+)\.(png|jpe?g|gif|svg|webp)$/i.test(f))
    .sort((a, b) => {
      const aBpmn = a.startsWith('gallery-bpmn-') ? 0 : 1;
      const bBpmn = b.startsWith('gallery-bpmn-') ? 0 : 1;
      return aBpmn - bBpmn || a.localeCompare(b, undefined, { numeric: true });
    });
  return {
    ...entry.data,
    slug,
    type: entry.data.type ?? [TYPE_DIRS[typeDir] ?? 'connector'],
    icon,
    gallery,
    entry,
  };
}

export async function getListings(): Promise<Listing[]> {
  const entries = await getCollection('listings');
  // Promoted first, then most recently updated; fall back to the name.
  return entries
    .map(toListing)
    .sort(
      (a, b) =>
        Number(b.promoted ?? false) - Number(a.promoted ?? false) ||
        (b.lastModified ?? '').localeCompare(a.lastModified ?? '') ||
        a.name.localeCompare(b.name),
    );
}

export const isConnector = (l: Listing) => l.type.includes('connector');
export const isBlueprint = (l: Listing) => l.type.includes('blueprint');
export const isSolutionAccelerator = (l: Listing) => l.type.includes('solution-accelerator');

/** Listings of the blueprint API feeds. Solution accelerators were part of these
 *  feeds before they became a type of their own, so they stay in them. */
export const inBlueprintFeed = (l: Listing) => isBlueprint(l) || isSolutionAccelerator(l);

/** A listing has downloadable content when it has templates, a Self-Managed
 *  template, or resources. Blueprints always have it, solution accelerators never. */
export const hasDownloadableContent = (l: Pick<Listing, 'templates' | 'saasTemplate' | 'smTemplate' | 'resources'>) =>
  l.templates.length > 0 || Boolean(l.saasTemplate) || Boolean(l.smTemplate) || l.resources.length > 0;

/** Display label for a runtime facet value (raw values are `bundle`/`self-hosted`). */
export const runtimeLabel = (r: string): string =>
  r === 'bundle' ? 'Camunda Connectors Runtime' : r === 'self-hosted' ? 'Self Hosted' : r;

/** URL of a media file that sits next to listing.md. */
export function assetUrl(l: Listing, file: string | null): string | null {
  return file ? u(`/listings/${l.slug}/assets/${file}`) : null;
}

/** Lowest compatible Camunda version, matching marketplace-api's requiredCamundaVersion. */
export const requiredVersion = (l: Listing) => l.compatibleVersions[0] ?? null;

/** marketplace-api: selfHosted = self-hosted only, not part of the SaaS bundle. */
export const selfHosted = (l: Listing) =>
  l.runtimes.includes('self-hosted') && !l.runtimes.includes('bundle');

/** marketplace-api: blueprints marked "listing-only"/"coming-soon" have no source files
 *  and are hidden from the default /api/v1/blueprints response. */
export const hasSourceFiles = (l: Listing) =>
  l.availability !== 'listing-only' && l.availability !== 'coming-soon';

/** All template URLs usable in Web Modeler SaaS ("Use in SaaS" button). */
export function saasTemplateUrls(l: Listing): string[] {
  if (l.saasTemplate) return [l.saasTemplate];
  return l.templates.map((t) => t.url);
}

export function webModelerImportUrl(l: Listing): string | null {
  const urls = saasTemplateUrls(l);
  if (!urls.length) return null;
  return `https://modeler.cloud.camunda.io/import/resources?source=${urls.join(',')}&title=${encodeURIComponent(l.name)}`;
}

export function parseVideo(url: string | undefined): { provider: string; id?: string; url: string } | null {
  if (!url) return null;
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  if (yt) return { provider: 'youtube', id: yt[1], url };
  const vimeo = url.match(/(?:player\.)?vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { provider: 'vimeo', id: vimeo[1], url };
  return { provider: 'link', url };
}

export function videoEmbedUrl(l: Listing): string | null {
  const v = parseVideo(l.video);
  if (!v?.id) return null;
  if (v.provider === 'youtube') return `https://www.youtube.com/embed/${v.id}`;
  if (v.provider === 'vimeo') return `https://player.vimeo.com/video/${v.id}`;
  return null;
}

/** Sorted unique values of a facet across a set of listings. */
export function facetValues(listings: Listing[], key: keyof Listing): string[] {
  const values = new Set<string>();
  for (const l of listings) {
    const v = l[key];
    if (Array.isArray(v)) {
      for (const x of v) {
        if (typeof x === 'string') values.add(x);
      }
    } else if (typeof v === 'string' && v) {
      values.add(v);
    }
  }
  // Numeric-aware, so "8.10" sorts after "8.9", not after "8.1".
  return [...values].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}
