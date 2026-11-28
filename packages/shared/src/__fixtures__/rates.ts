import type { CaRates } from '../cost/ca.ts';
import type { WageInfo } from '../schemas.ts';

/** Fixed, round test rates so cost tests don't change with tax years. Not real rates. */
export const CA_TEST_RATES: CaRates = {
  taxYear: 2000,
  cpp: { rate: 0.0595, basicExemption: 3500, ympe: 70000, tier2Rate: 0.04, yampe: 80000 },
  qpp: { rate: 0.064, basicExemption: 3500, ympe: 70000, tier2Rate: 0.04, yampe: 80000 },
  ei: { employeeRate: 0.0164, employeeRateQC: 0.0131, maxInsurable: 65000 },
  qpip: { employerRate: 0.00692, maxInsurable: 98000 },
  workersCompAvgRate: {
    NL: 0.015,
    PE: 0.015,
    NS: 0.015,
    NB: 0.015,
    QC: 0.015,
    ON: 0.015,
    MB: 0.015,
    SK: 0.015,
    AB: 0.015,
    BC: 0.015,
    YT: null,
    NT: 0.015,
    NU: 0.015,
  },
};

const baseWage: WageInfo = {
  low: null,
  median: null,
  high: null,
  average: null,
  isAnnual: false,
  geoLevel: 'national',
  geoName: 'Canada',
  source: 'Test',
  refPeriod: '2025',
  comment: null,
};

export const hourly = (median: number | null, average: number | null = null): WageInfo => ({
  ...baseWage,
  median,
  average,
  isAnnual: false,
});

export const annual = (median: number): WageInfo => ({ ...baseWage, median, isAnnual: true });
