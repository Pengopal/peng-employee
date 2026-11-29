import { describe, expect, it } from 'vite-plus/test';
import { annual, hourly, US_TEST_RATES } from '../__fixtures__/rates.ts';
import { COUNTRIES } from '../countries.ts';
import { estimateYearlyCost, type CostEstimate } from './core.ts';
import { COST_RULES } from './index.ts';
import { US_RATES_2026, usRules } from './us.ts';

const u = usRules(US_TEST_RATES); // ssWageBase 176100, TX suta 0.027 on 9000
const line = (c: CostEstimate | null, key: string) => c?.lines.find((l) => l.key === key)?.amount;

describe('United States rules', () => {
  it('US full-time hourly uses 40h', () =>
    expect(estimateYearlyCost(hourly(20), 'full', 'TX', u)!.gross).toBe(41600));
  it('FICA, FUTA, SUTA lines', () => {
    const c = estimateYearlyCost(hourly(20), 'full', 'TX', u)!;
    expect(line(c, 'socialSecurity')).toBe(2579);
    expect(line(c, 'medicare')).toBe(603);
    expect(line(c, 'futa')).toBe(42);
    expect(line(c, 'suta')).toBe(243);
  });
  it('SS capped at wage base', () =>
    expect(line(estimateYearlyCost(annual(300000), 'full', 'TX', u)!, 'socialSecurity')).toBe(
      Math.round(176100 * 0.062),
    ));
  it('Medicare has no cap', () =>
    expect(line(estimateYearlyCost(annual(300000), 'full', 'TX', u)!, 'medicare')).toBe(4350));
  it('a state whose new-employer rate depends on the industry has no SUTA line', () => {
    const c = estimateYearlyCost(hourly(20), 'full', 'WA', u)!;
    expect(line(c, 'suta')).toBeUndefined();
    expect(line(c, 'futa')).toBe(42);
  });
  it('lists what is left out, including those states', () => {
    expect(u.notIncluded.join(' ')).toMatch(/workers’ compensation/i);
    expect(u.notIncluded.join(' ')).toMatch(/health insurance/i);
    expect(u.notIncluded.join(' ')).toMatch(/Washington/);
  });
});

describe('2026 US rates', () => {
  it('cover every state and DC', () => {
    expect(Object.keys(US_RATES_2026.suta).sort()).toEqual(
      Object.keys(COUNTRIES.US.regions).sort(),
    );
  });
  it('2026 Social Security wage base is $184,500', () =>
    expect(US_RATES_2026.socialSecurity.wageBase).toBe(184500));
  it('rates are fractions, not percents', () => {
    for (const s of Object.values(US_RATES_2026.suta)) {
      if (s) expect(s.rate).toBeLessThan(0.1);
    }
  });
  it('is registered in COST_RULES', () => expect(COST_RULES.US?.country).toBe('US'));
});
