import { describe, expect, it } from 'vite-plus/test';
import { candidatesFrom, GUIDES_VERSION } from './index.ts';
import type { Guide } from './schema.ts';

const g = (slug: string, over: Partial<Guide> = {}): Guide =>
  ({ slug, sectors: ['all'], countries: ['CA', 'US', 'GB'], priority: 5, ...over }) as Guide;

const lib = [
  g('all-late', { priority: 9 }),
  g('all-early', { priority: 1 }),
  g('food-one', { sectors: ['food-drink'], priority: 7 }),
  g('food-gb-only', { sectors: ['food-drink'], countries: ['GB'] }),
  g('trades-one', { sectors: ['trades'] }),
  g('food-and-retail', { sectors: ['food-drink', 'retail'], priority: 2 }),
];

describe('candidatesFrom', () => {
  it('keeps the country, puts sector guides first, then all guides, each by priority', () => {
    expect(candidatesFrom(lib, 'CA', 'food-drink').map((x) => x.slug)).toEqual([
      'food-and-retail',
      'food-one',
      'all-early',
      'all-late',
    ]);
  });

  it('includes country-specific guides for that country only', () => {
    expect(candidatesFrom(lib, 'GB', 'food-drink').map((x) => x.slug)).toContain('food-gb-only');
  });

  it('with no sector, gives only all guides', () => {
    expect(candidatesFrom(lib, 'US', null).map((x) => x.slug)).toEqual(['all-early', 'all-late']);
  });

  it('breaks priority ties by slug', () => {
    const tie = [g('b'), g('a')];
    expect(candidatesFrom(tie, 'CA', null).map((x) => x.slug)).toEqual(['a', 'b']);
  });
});

describe('GUIDES_VERSION', () => {
  it('is a short stable string', () => {
    expect(GUIDES_VERSION).toMatch(/^[0-9a-f]{8}$/);
  });
});
