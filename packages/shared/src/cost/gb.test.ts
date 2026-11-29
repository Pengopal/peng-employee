import { describe, expect, it } from 'vite-plus/test';
import { annual, GB_TEST_RATES, hourly } from '../__fixtures__/rates.ts';
import { estimateYearlyCost, type CostEstimate } from './core.ts';
import { GB_RATES_2026, gbRules } from './gb.ts';
import { COST_RULES } from './index.ts';

const g = gbRules(GB_TEST_RATES); // NI 0.15 above 5000; pension band 6240–50270
const line = (c: CostEstimate | null, key: string) => c?.lines.find((l) => l.key === key)?.amount;

describe('United Kingdom rules', () => {
  it('GB full-time 37.5h', () =>
    expect(estimateYearlyCost(hourly(12), 'full', 'E12000007', g)!.gross).toBe(23400));
  it('employer NI and pension', () => {
    const c = estimateYearlyCost(hourly(12), 'full', 'E12000007', g)!;
    expect(line(c, 'employerNI')).toBe(Math.round((23400 - 5000) * 0.15));
    expect(line(c, 'pension')).toBe(Math.round((23400 - 6240) * 0.03));
  });
  it('pension capped at upper band', () =>
    expect(line(estimateYearlyCost(annual(80000), 'full', 'E12000007', g)!, 'pension')).toBe(
      Math.round((50270 - 6240) * 0.03),
    ));
  it('no pension line below the auto-enrolment trigger', () => {
    const c = estimateYearlyCost(hourly(9), 'part', 'S92000003', g)!; // 9 × 20 × 52 = 9,360
    expect(line(c, 'pension')).toBeUndefined();
    expect(line(c, 'employerNI')).toBe(Math.round((9360 - 5000) * 0.15));
  });
  it('no NI below the secondary threshold', () =>
    expect(line(estimateYearlyCost(annual(4000), 'full', 'W92000004', g)!, 'employerNI')).toBe(0));
  it('Employment Allowance note present', () =>
    expect(g.notes.join(' ')).toMatch(/Employment Allowance/));
  it('lists what is left out', () => expect(g.notIncluded.join(' ')).toMatch(/benefits/i));
});

describe('2026 UK rates', () => {
  it('match GOV.UK for 2026 to 2027', () =>
    expect(GB_RATES_2026).toMatchObject({
      taxYear: 2026,
      employerNi: { rate: 0.15, secondaryThreshold: 5000 },
      pension: { rate: 0.03, trigger: 10000, lower: 6240, upper: 50270 },
      employmentAllowance: 10500,
    }));
  it('is registered in COST_RULES', () => expect(COST_RULES.GB?.country).toBe('GB'));
});
