import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';
import {
  type CaseResult,
  allowedBaseUrl,
  parseGolden,
  planIndustry,
  scoreCase,
  summarize,
} from './run.ts';

describe('scoreCase', () => {
  const expected = { naics: ['311811', '722512'], codes: ['63202', '65201', '63200'] };

  it('an industry hit means the top match is one of the expected industries', () => {
    expect(scoreCase(expected, { topIndustry: '722512', roles: [] }).industryHit).toBe(true);
    expect(scoreCase(expected, { topIndustry: '445110', roles: [] }).industryHit).toBe(false);
    expect(scoreCase(expected, { topIndustry: null, roles: [] }).industryHit).toBe(false);
  });

  it('precision@5 = |top 5 ∩ expected| / 5', () => {
    const roles = ['63202', '99999', '63200', '88888', '65201', '63202'];
    expect(scoreCase(expected, { topIndustry: '311811', roles }).precisionAt5).toBe(3 / 5);
  });

  it('fewer than five roles still divides by five', () => {
    expect(scoreCase(expected, { topIndustry: '311811', roles: ['63202'] }).precisionAt5).toBe(
      1 / 5,
    );
  });
});

describe('planIndustry', () => {
  it('uses the matched industry when it is right, else the first expected one (the owner would correct it)', () => {
    expect(planIndustry(['311811', '722512'], '722512')).toBe('722512');
    expect(planIndustry(['311811', '722512'], '445110')).toBe('311811');
    expect(planIndustry(['311811'], null)).toBe('311811');
  });
});

describe('summarize', () => {
  const r = (country: string, industryHit: boolean, precisionAt5: number | null): CaseResult => ({
    id: `${country}-x`,
    country,
    vague: precisionAt5 === null,
    industryHit,
    precisionAt5,
    degraded: false,
  });

  it('hit rate over all cases, precision over cases with a plan, and the targets', () => {
    const s = summarize([
      r('CA', true, 0.8),
      r('CA', true, 0.6),
      r('CA', false, 0.2),
      r('CA', true, null),
      r('US', true, 1),
    ]);
    expect(s.CA).toEqual({
      cases: 4,
      industryHitRate: 0.75,
      precisionAt5: 1.6 / 3,
      degraded: 0,
      meetsTargets: false,
    });
    expect(s.US).toMatchObject({
      cases: 1,
      industryHitRate: 1,
      precisionAt5: 1,
      meetsTargets: true,
    });
  });
});

describe('allowedBaseUrl', () => {
  it('only a local API: the eval uses the Turnstile test token and spends LLM quota', () => {
    expect(allowedBaseUrl('http://localhost:8787')).toBe(true);
    expect(allowedBaseUrl('http://127.0.0.1:8787/')).toBe(true);
    expect(allowedBaseUrl('https://peng-employee.example.workers.dev')).toBe(false);
    expect(allowedBaseUrl('http://localhost.evil.example:8787')).toBe(false);
    expect(allowedBaseUrl('not a url')).toBe(false);
  });
});

describe('golden.json', () => {
  const golden = parseGolden(
    JSON.parse(readFileSync(new URL('./golden.json', import.meta.url), 'utf8')),
  );
  const count = (cc: string, vague?: boolean) =>
    golden.filter((c) => c.country === cc && (vague === undefined || c.vague === vague)).length;

  it('about 20 CA, 8 US and 7 GB cases, with vague ones in each country', () => {
    expect([count('CA'), count('US'), count('GB')]).toEqual([20, 8, 7]);
    expect([count('CA', true), count('US', true), count('GB', true)]).toEqual([2, 1, 1]);
  });

  it('unique ids; every non-vague case has expected industries and roles', () => {
    expect(new Set(golden.map((c) => c.id)).size).toBe(golden.length);
    for (const c of golden.filter((g) => !g.vague)) {
      expect(c.naics.length, c.id).toBeGreaterThan(0);
      expect(c.codes.length, c.id).toBeGreaterThanOrEqual(3);
    }
  });

  it('Quebec and the three territories are covered', () => {
    const regions = new Set(golden.filter((c) => c.country === 'CA').map((c) => c.region));
    for (const r of ['QC', 'YT', 'NT', 'NU']) expect(regions).toContain(r);
  });

  it('rejects a malformed case', () => {
    expect(() => parseGolden({ cases: [{ id: 'x', country: 'FR' }] })).toThrow(/x/);
  });
});
