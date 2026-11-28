import { describe, expect, it } from 'vite-plus/test';
import { annual, CA_TEST_RATES, hourly } from '../__fixtures__/rates.ts';
import { caRules, CA_RATES_2026 } from './ca.ts';
import { estimateYearlyCost, type CostEstimate } from './core.ts';

const r = caRules(CA_TEST_RATES);
const line = (c: CostEstimate | null, key: string) => c?.lines.find((l) => l.key === key)?.amount;

describe('estimateYearlyCost (core, with Canada rules)', () => {
  it('hourly gross = rate × full-time hours × 52', () => {
    expect(estimateYearlyCost(hourly(20), 'full', 'ON', r)!.gross).toBe(39000);
  });
  it('part-time hourly uses 20 hours', () => {
    expect(estimateYearlyCost(hourly(20), 'part', 'ON', r)!.gross).toBe(20800);
  });
  it('annual part-time scales by 20 / 37.5', () => {
    expect(estimateYearlyCost(annual(60000), 'part', 'ON', r)!.gross).toBe(32000);
  });
  it('uses the average when the median is missing', () => {
    expect(estimateYearlyCost(hourly(null, 21), 'full', 'ON', r)!.basis).toBe('average');
  });
  it('returns null when there is no median or average', () => {
    expect(estimateYearlyCost(hourly(null, null), 'full', 'ON', r)).toBeNull();
  });
  it('total = gross + all lines, in whole dollars', () => {
    const c = estimateYearlyCost(hourly(20.37), 'full', 'ON', r)!;
    expect(c.total).toBe(c.gross + c.lines.reduce((s, l) => s + l.amount, 0));
    expect(Number.isInteger(c.total)).toBe(true);
    expect(c.lines.every((l) => Number.isInteger(l.amount))).toBe(true);
  });
});

describe('Canada rules', () => {
  it('EI employer premium is 1.4 × the employee rate', () => {
    expect(line(estimateYearlyCost(hourly(20), 'full', 'ON', r), 'ei')).toBe(
      Math.round(39000 * 0.0164 * 1.4),
    );
  });
  it('EI is capped at maximum insurable earnings', () => {
    expect(line(estimateYearlyCost(annual(100000), 'full', 'ON', r), 'ei')).toBe(
      Math.round(65000 * 0.0164 * 1.4),
    );
  });
  it('CPP = (gross − basic exemption) × rate below the YMPE', () => {
    expect(line(estimateYearlyCost(hourly(20), 'full', 'ON', r), 'pension')).toBe(
      Math.round((39000 - 3500) * 0.0595),
    );
  });
  it('CPP2 applies between the YMPE and YAMPE', () => {
    expect(line(estimateYearlyCost(annual(90000), 'full', 'ON', r), 'pension')).toBe(
      Math.round((70000 - 3500) * 0.0595 + 10000 * 0.04),
    );
  });
  it('no CPP below the basic exemption', () => {
    expect(line(estimateYearlyCost(annual(3000), 'full', 'ON', r), 'pension')).toBe(0);
  });
  it('Quebec uses QPP, the reduced EI rate and QPIP', () => {
    const c = estimateYearlyCost(hourly(20), 'full', 'QC', r);
    expect(line(c, 'pension')).toBe(Math.round((39000 - 3500) * 0.064));
    expect(line(c, 'ei')).toBe(Math.round(39000 * 0.0131 * 1.4));
    expect(line(c, 'qpip')).toBe(Math.round(39000 * 0.00692));
  });
  it('QPIP only applies in Quebec', () => {
    expect(line(estimateYearlyCost(hourly(20), 'full', 'ON', r), 'qpip')).toBeUndefined();
  });
  it('workers’ comp uses the provincial average rate', () => {
    expect(line(estimateYearlyCost(hourly(20), 'full', 'ON', r), 'workersComp')).toBe(
      Math.round(39000 * 0.015),
    );
  });
  it('omits workers’ comp where the rate is not confirmed', () => {
    expect(line(estimateYearlyCost(hourly(20), 'full', 'YT', r), 'workersComp')).toBeUndefined();
  });
  it('labels lines in plain language', () => {
    const labels = estimateYearlyCost(hourly(20), 'full', 'QC', r)!.lines.map((l) => l.label);
    expect(labels).toContain('Quebec Pension Plan (employer share)');
  });
});

describe('CA_RATES_2026 (real rates)', () => {
  it('carries a source for every rate group', () => {
    const rules = caRules(CA_RATES_2026);
    for (const key of ['cpp', 'ei', 'qpp', 'qpip', 'workersComp']) {
      expect(rules.sources[key]).toMatch(/^https:\/\//);
    }
  });
  it('uses the published 2026 CPP and EI figures', () => {
    expect(CA_RATES_2026.cpp.ympe).toBe(74600);
    expect(CA_RATES_2026.cpp.yampe).toBe(85000);
    expect(CA_RATES_2026.ei.maxInsurable).toBe(68900);
    expect(CA_RATES_2026.ei.employeeRate).toBe(0.0163);
  });
});
