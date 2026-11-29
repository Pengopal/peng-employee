import { COUNTRIES } from '../countries.ts';
import type { CostLine, CostRules } from './core.ts';

export interface UsRates {
  taxYear: number;
  socialSecurity: { rate: number; wageBase: number };
  medicareRate: number;
  /** FUTA after the full state credit (0.6%), on the first $7,000. */
  futa: { rate: number; wageBase: number };
  /**
   * New-employer state unemployment (SUTA) rate and wage base per state. null = the rate depends on the
   * industry with no single published figure, so it is left out and listed as not included.
   */
  suta: Record<string, { rate: number; wageBase: number } | null>;
}

const s = (percent: number, wageBase: number) => ({ rate: percent / 100, wageBase });

/**
 * 2026 employer rates. Social Security and Medicare: SSA. FUTA: IRS (6.0% less the 5.4% state credit).
 * SUTA: each state's 2026 new-employer rate for a business outside construction, with any flat add-on every
 * new employer pays (for example California's 0.1% training tax, DC's 0.2% admin fee, Nevada's 0.05% CEP tax),
 * from the table in `US_SOURCES.suta` ("as of October 2026", built from state agency pages and the
 * US Department of Labor's July 2026 table). Rates are percent ÷ 100.
 */
export const US_RATES_2026: UsRates = {
  taxYear: 2026,
  socialSecurity: { rate: 0.062, wageBase: 184500 },
  medicareRate: 0.0145,
  futa: { rate: 0.006, wageBase: 7000 },
  suta: {
    AK: s(1.0, 54200),
    AL: s(2.7, 8000),
    AR: s(2.2, 7000), // 2.0% + 0.2% stabilization
    AZ: s(2.0, 8000),
    CA: s(3.5, 7000), // 3.4% + 0.1% Employment Training Tax
    CO: s(3.05, 30600), // combined, non-construction
    CT: s(1.9, 27000),
    DC: s(2.9, 9000), // 2.7% + 0.2% administrative assessment
    DE: s(1.0, 14500),
    FL: s(2.7, 7000),
    GA: s(2.7, 9500),
    HI: s(2.41, 64500), // 2.40% + 0.01% employment and training
    IA: s(1.0, 20400),
    ID: s(1.0, 58300),
    IL: s(3.35, 14250),
    IN: s(2.5, 9500),
    KS: s(1.75, 15100),
    KY: s(2.7, 12000),
    LA: null,
    MA: s(2.42, 15000),
    MD: null,
    ME: s(2.54, 12000), // combined UI + CSSF + UPAF
    MI: s(2.7, 9000),
    MN: null,
    MO: s(2.376, 9000),
    MS: s(1.0, 14000),
    MT: null,
    NC: s(1.0, 34200),
    ND: s(1.0, 46600),
    NE: s(1.25, 9000),
    NH: s(1.7, 14000), // 2.7% less the 1.0% trust fund reduction
    NJ: s(2.8, 44800),
    NM: null,
    NV: s(3.0, 43700), // 2.95% + 0.05% Career Enhancement Program
    NY: s(4.1, 17600), // includes the 0.075% re-employment services fund
    OH: s(2.85, 9000), // 2.7% + 0.15% fee
    OK: s(1.5, 25000),
    OR: s(2.4, 56700),
    PA: s(3.822, 10000),
    RI: s(1.21, 30800), // 1.00% + 0.21% job development assessment
    SC: s(1.06, 14000),
    SD: s(1.75, 15000), // first-year 1.20% + 0.55% investment fee
    TN: s(2.7, 7000),
    TX: s(2.7, 9000),
    UT: null,
    VA: s(2.5, 8000),
    VT: s(1.0, 15400),
    WA: null,
    WI: s(3.05, 14000), // payroll under $500,000
    WV: s(2.7, 9500),
    WY: null,
  },
};

const US_SOURCES: Record<string, string> = {
  socialSecurity: 'https://www.ssa.gov/oact/COLA/cbb.html',
  medicare: 'https://www.irs.gov/taxtopics/tc751',
  futa: 'https://www.irs.gov/businesses/small-businesses-self-employed/federal-unemployment-tax',
  suta: 'https://www.asuresoftware.com/suta-wage-base-and-new-employer-rates-by-state-for-2026/',
};

/** United States employer cost rules for a given set of rates (real rates by default). */
export function usRules(rates: UsRates = US_RATES_2026): CostRules {
  const leftOut = Object.entries(rates.suta)
    .filter(([, v]) => v === null)
    .map(([code]) => COUNTRIES.US.regions[code] ?? code);
  return {
    country: 'US',
    taxYear: rates.taxYear,
    lines(base, regionCode) {
      const out: CostLine[] = [
        {
          key: 'socialSecurity',
          label: 'Social Security (employer share)',
          amount: Math.min(base, rates.socialSecurity.wageBase) * rates.socialSecurity.rate,
        },
        { key: 'medicare', label: 'Medicare (employer share)', amount: base * rates.medicareRate },
        {
          key: 'futa',
          label: 'Federal unemployment tax (FUTA)',
          amount: Math.min(base, rates.futa.wageBase) * rates.futa.rate,
        },
      ];
      const suta = rates.suta[regionCode];
      if (suta) {
        out.push({
          key: 'suta',
          label: 'State unemployment tax (new-employer rate)',
          amount: Math.min(base, suta.wageBase) * suta.rate,
        });
      }
      return out;
    },
    included: [
      'Pay before tax',
      'Employer Social Security and Medicare',
      'Federal unemployment tax (FUTA)',
      'State unemployment tax at the rate for a new business',
    ],
    notIncluded: [
      'Workers’ compensation insurance',
      'Health insurance and other benefits',
      'Other state and local payroll taxes (for example disability or paid leave programs)',
      `State unemployment tax in ${leftOut.join(', ')}, where the new-business rate depends on your industry`,
      'Overtime',
      'Hiring, training and equipment costs',
    ],
    notes: [
      'State unemployment tax uses the rate for a new business outside construction. Your state sets your own rate later.',
      'Social Security stops at the yearly wage limit; Medicare has no limit.',
    ],
    sources: US_SOURCES,
  };
}
