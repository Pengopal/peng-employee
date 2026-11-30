import { describe, expect, it } from 'vite-plus/test';
import { SECTOR_GROUPS, sectorOf } from './sectors.ts';

describe('sectorOf', () => {
  it.each([
    ['311811', 'food-drink'], // Retail Bakeries: NAICS puts it under manufacturing, owners don't
    ['722511', 'food-drink'],
    ['445110', 'food-drink'],
    ['448140', 'retail'],
    ['332710', 'making'],
    ['238220', 'trades'],
    ['541211', 'professional'],
    ['621210', 'health-care'],
    ['812111', 'personal-services'],
  ])('%s is %s', (code, group) => {
    expect(sectorOf(code)).toBe(group);
  });

  it('an industry in no group has no sector', () => {
    expect(sectorOf('921110')).toBeNull();
  });
});

describe('SECTOR_GROUPS', () => {
  it('no prefix belongs to two groups', () => {
    const all = Object.values(SECTOR_GROUPS).flatMap((g) => g.prefixes);
    expect(new Set(all).size).toBe(all.length);
  });

  it('every group has a plain label with no codes', () => {
    for (const g of Object.values(SECTOR_GROUPS)) expect(g.label).toMatch(/^[A-Z][a-z ,]+$/);
  });
});
