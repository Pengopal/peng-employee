import { describe, expect, it } from 'vite-plus/test';
import { COUNTRY_CODES } from '../countries.ts';
import { GUIDES } from './library/index.ts';
import { GuideSchema, type Guide } from './schema.ts';
import { COVERED_SECTORS, SECTOR_GROUPS } from './sectors.ts';

/** Every guide must have been checked against the real tools within this many days (spec §9). */
const MAX_AGE_DAYS = 183;
const TRACKING = /[?&](utm_[a-z]+|ref|aff|affiliate|via)=|\/aff(iliate)?\//i;
const CURRENCY = /[$£€]\s?\d|\b(CA|US)\$\s?\d/;

function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}
const urls = (g: Guide) => [...g.tools.map((t) => t.url), ...g.sources.map((s) => s.url)];

describe('the guide library', () => {
  it.each(GUIDES.map((g) => [g.slug, g] as const))('%s passes the guide schema', (_, g) => {
    expect(GuideSchema.safeParse(g).error?.issues ?? []).toEqual([]);
  });

  it('slugs are unique', () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))(
    '%s links are https with no tracking',
    (_, g) => {
      for (const u of urls(g)) {
        expect(new URL(u).protocol, u).toBe('https:');
        expect(u, u).not.toMatch(TRACKING);
      }
    },
  );

  it.each(GUIDES.map((g) => [g.slug, g] as const))('%s cites real-user reviews', (_, g) => {
    expect(g.sources.some((s) => s.kind === 'reviews')).toBe(true);
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))('%s was checked recently', (_, g) => {
    const age = (Date.now() - Date.parse(`${g.checkedOn}T00:00:00Z`)) / 86_400_000;
    expect(age, `re-check ${g.slug}: see docs/guides-maintenance.md`).toBeLessThanOrEqual(
      MAX_AGE_DAYS,
    );
    expect(age).toBeGreaterThan(-1);
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))('%s has no prices', (_, g) => {
    for (const s of strings(g)) expect(s).not.toMatch(CURRENCY);
  });

  it('every covered sector has at least 4 guides in each country', () => {
    for (const sector of COVERED_SECTORS) {
      expect(SECTOR_GROUPS[sector]).toBeDefined();
      for (const c of COUNTRY_CODES) {
        const n = GUIDES.filter(
          (g) => g.sectors.includes(sector) && g.countries.includes(c),
        ).length;
        expect(n, `${sector} in ${c}`).toBeGreaterThanOrEqual(4);
      }
    }
  });
});
