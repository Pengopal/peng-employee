import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vite-plus/test';
import { parseIndustry } from './parse.ts';

const fx = fileURLToPath(new URL('./fixtures/', import.meta.url));

describe('parseIndustry', () => {
  const rows = parseIndustry(fx);

  it('keeps 6-digit codes only', () => {
    expect(rows.map((r) => r.code).sort()).toEqual(['311811', '445291', '722512']);
  });
  it('carries title and definition', () => {
    const bakery = rows.find((r) => r.code === '311811')!;
    expect(bakery.title).toBe('Bakeries, manufacture of products for retail sale');
    expect(bakery.definition).toMatch(/^This Canadian industry comprises/);
  });
  it('collects examples but not exclusions', () => {
    const bakery = rows.find((r) => r.code === '311811')!;
    expect(bakery.examples.some((e) => e.startsWith('bakeries, baking from flour'))).toBe(true);
    expect(bakery.examples.some((e) => e.startsWith('manufacturing bakery products'))).toBe(false);
  });
  it('an industry without elements has no examples', () => {
    expect(rows.find((r) => r.code === '445291')!.examples).toEqual([]);
  });
});
