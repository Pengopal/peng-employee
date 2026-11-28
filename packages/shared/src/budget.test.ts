import { describe, expect, it } from 'vite-plus/test';
import { CA_TEST_RATES, hourly } from './__fixtures__/rates.ts';
import { fitBudget } from './budget.ts';
import { caRules } from './cost/ca.ts';
import type { Budget, PlanRole } from './schemas.ts';

const rules = caRules(CA_TEST_RATES);

const role = (code: string, rate: number | null): PlanRole => ({
  code,
  title: code,
  whatTheyDo: '',
  tier: 'first',
  reason: null,
  suggestedHours: 'full',
  wage: rate === null ? null : hourly(rate),
});

// With the test rates in Ontario: r1 full 42,592 / part 22,619; r2 full 38,313 / part 20,337.
const r1 = role('r1', 20);
const r2 = role('r2', 18);
const r3 = role('r3', 25);
const rExpensive = role('rExpensive', 40);
const rCheap = role('rCheap', 15);
const rNoWage = role('rNoWage', null);

const yr = (amount: number): Budget => ({ amount, period: 'year' });
const codes = (xs: { role?: PlanRole; code?: string }[]) =>
  xs.map((x) => (x.role ? x.role.code : x.code));

describe('fitBudget', () => {
  it('adds in rank order within budget', () => {
    expect(codes(fitBudget([r1, r2, r3], yr(80000), 'ON', rules).fits)).toEqual(['r1', 'r2']);
  });
  it('sends roles that do not fit to later', () => {
    expect(codes(fitBudget([r1, r2, r3], yr(80000), 'ON', rules).later)).toEqual(['r3']);
  });
  it('keeps full-time when it fits', () => {
    expect(fitBudget([r1], yr(80000), 'ON', rules).fits[0]!.hours).toBe('full');
  });
  it('tries part-time when full-time does not fit', () => {
    expect(fitBudget([r1, r2], yr(65000), 'ON', rules).fits[1]!.hours).toBe('part');
  });
  it('keeps scanning after a miss', () => {
    expect(codes(fitBudget([r1, rExpensive, rCheap], yr(70000), 'ON', rules).fits)).toContain(
      'rCheap',
    );
  });
  it('month budget ×12', () => {
    expect(fitBudget([r1], { amount: 5000, period: 'month' }, 'ON', rules).budgetYearly).toBe(
      60000,
    );
  });
  it('total is the sum of what fits and never exceeds the budget', () => {
    const f = fitBudget([r1, r2, r3, rCheap], yr(80000), 'ON', rules);
    expect(f.totalYearly).toBe(f.fits.reduce((s, x) => s + x.yearly, 0));
    expect(f.totalYearly).toBeLessThanOrEqual(f.budgetYearly);
  });
  it('no-wage roles excluded from totals', () => {
    const f = fitBudget([rNoWage, r1], yr(1e6), 'ON', rules);
    expect(codes(f.noWage)).toEqual(['rNoWage']);
    expect(f.totalYearly).toBe(f.fits[0]!.yearly);
  });
  it('nothing fits → empty fits and cheapest part-time option', () => {
    const f = fitBudget([r1, r2], { amount: 500, period: 'month' }, 'ON', rules);
    expect(f.fits).toEqual([]);
    expect(f.cheapest).toMatchObject({ hours: 'part' });
    expect(f.cheapest!.role.code).toBe('r2');
  });
  it('no roles with wages → cheapest is null', () => {
    expect(fitBudget([rNoWage], yr(1000), 'ON', rules).cheapest).toBeNull();
  });
});
