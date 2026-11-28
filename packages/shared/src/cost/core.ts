import { COUNTRIES, PART_TIME_HOURS, type CountryCode } from '../countries.ts';
import type { Hours, WageInfo } from '../schemas.ts';

/** One employer cost on top of pay, in whole currency units per year. */
export interface CostLine {
  key: string;
  label: string;
  amount: number;
}

/** A country's employer cost rules. Country-specific code lives only in `cost/<country>.ts`. */
export interface CostRules {
  country: CountryCode;
  taxYear: number;
  /** Employer costs for a yearly gross `base` in `regionCode`. Amounts may be fractional; the core rounds them. */
  lines(base: number, regionCode: string): CostLine[];
  /** Plain-language list of what the estimate covers. */
  included: string[];
  /** Plain-language list of real costs the estimate leaves out. */
  notIncluded: string[];
  notes: string[];
  /** Source URL per rate group. */
  sources: Record<string, string>;
}

export interface CostEstimate {
  gross: number;
  lines: CostLine[];
  total: number;
  basis: 'median' | 'average';
}

/**
 * Yearly cost of one hire: gross pay plus employer costs, all whole numbers.
 * Hourly wages are rate × weekly hours × 52. Annual wages are full-time salaries, scaled down for part-time.
 * Returns null when the wage has neither a median nor an average.
 */
export function estimateYearlyCost(
  wage: WageInfo,
  hours: Hours,
  regionCode: string,
  rules: CostRules,
): CostEstimate | null {
  const basis = wage.median !== null ? 'median' : wage.average !== null ? 'average' : null;
  if (basis === null) return null;
  const rate = wage[basis] as number;

  const fullTimeHours = COUNTRIES[rules.country].fullTimeHours;
  const weeklyHours = hours === 'full' ? fullTimeHours : PART_TIME_HOURS;
  const gross = Math.round(
    wage.isAnnual ? (rate * weeklyHours) / fullTimeHours : rate * weeklyHours * 52,
  );

  const lines = rules
    .lines(gross, regionCode)
    .map((l) => ({ ...l, amount: Math.max(0, Math.round(l.amount)) }));
  const total = gross + lines.reduce((sum, l) => sum + l.amount, 0);
  return { gross, lines, total, basis };
}
