import type { CountryCode } from '../countries.ts';
import { GUIDES } from './library/index.ts';
import type { Guide, SectorGroup } from './schema.ts';

export * from './schema.ts';
export * from './sectors.ts';
export { GUIDES };

const bySlug = new Map(GUIDES.map((g) => [g.slug, g]));

export function guideBySlug(slug: string): Guide | undefined {
  return bySlug.get(slug);
}

const order = (a: Guide, b: Guide) => a.priority - b.priority || a.slug.localeCompare(b.slug);

/** Guides for a country and sector: the sector's own guides first, then guides for everyone, each by priority. */
export function candidatesFrom(
  guides: Guide[],
  country: CountryCode,
  sector: SectorGroup | null,
): Guide[] {
  const here = guides.filter((g) => g.countries.includes(country));
  const own = sector ? here.filter((g) => g.sectors.includes(sector)).sort(order) : [];
  const everyone = here.filter((g) => g.sectors.includes('all') && !own.includes(g)).sort(order);
  return [...own, ...everyone];
}

export function guideCandidates(country: CountryCode, sector: SectorGroup | null): Guide[] {
  return candidatesFrom(GUIDES, country, sector);
}

/** The guides a plan gets when the LLM picks none, or too few: the first `n` candidates. */
export function fallbackGuides(country: CountryCode, sector: SectorGroup | null, n = 3): Guide[] {
  return guideCandidates(country, sector).slice(0, n);
}

/** FNV-1a, 32-bit: a small sync hash, enough to tell library versions apart in a cache key. */
function fnv1a(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** Changes whenever a guide is added, removed or re-checked, so cached LLM picks are not reused across versions. */
export const GUIDES_VERSION = fnv1a(
  GUIDES.map((g) => `${g.slug}@${g.checkedOn}`)
    .sort()
    .join('|'),
);
