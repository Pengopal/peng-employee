import type { CostLine, CostRules } from './core.ts';

/** A two-tier pension plan (CPP or QPP): first tier above the exemption up to the YMPE, second tier up to the YAMPE. */
export interface PensionRates {
  rate: number;
  basicExemption: number;
  ympe: number;
  tier2Rate: number;
  yampe: number;
}

export interface CaRates {
  taxYear: number;
  cpp: PensionRates;
  qpp: PensionRates;
  /** Employee premium rates. The employer pays 1.4 × these. */
  ei: { employeeRate: number; employeeRateQC: number; maxInsurable: number };
  qpip: { employerRate: number; maxInsurable: number };
  /** Average workers' compensation rate per province as a fraction of payroll. null = not confirmed, left out. */
  workersCompAvgRate: Record<string, number | null>;
}

const EI_EMPLOYER_MULTIPLIER = 1.4;

/**
 * 2026 employer rates. Every figure comes from the source listed in `CA_SOURCES`.
 * Workers' comp uses AWCBC provisional 2026 averages (per $100 of payroll ÷ 100).
 * Yukon's 2026 average was not confirmed, so it is left out and listed as not included.
 */
export const CA_RATES_2026: CaRates = {
  taxYear: 2026,
  cpp: { rate: 0.0595, basicExemption: 3500, ympe: 74600, tier2Rate: 0.04, yampe: 85000 },
  qpp: { rate: 0.063, basicExemption: 3500, ympe: 74600, tier2Rate: 0.04, yampe: 85000 },
  ei: { employeeRate: 0.0163, employeeRateQC: 0.013, maxInsurable: 68900 },
  qpip: { employerRate: 0.00602, maxInsurable: 103000 },
  workersCompAvgRate: {
    NL: 0.0173,
    PE: 0.0125,
    NS: 0.0265,
    NB: 0.011,
    QC: 0.0154,
    ON: 0.0123,
    MB: 0.0095,
    SK: 0.0122,
    AB: 0.0146,
    BC: 0.0155,
    YT: null,
    NT: 0.024,
    NU: 0.024,
  },
};

const CA_SOURCES: Record<string, string> = {
  cpp: 'https://www.investmentexecutive.com/industry-news/cra-announces-cpp-maximum-pensionable-earnings-for-2026/',
  ei: 'https://www.canada.ca/en/employment-social-development/news/2025/09/canada-employment-insurance-commission-sets-the-2026-employment-insurance-premium-rate.html',
  qpp: 'https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/qpp-contributions/maximum-pensionable-earnings-and-contribution-rate/',
  qpip: 'https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/qpip-premiums/maximum-insurable-earnings-and-premium-rate/',
  workersComp:
    'https://awcbc.org/data-and-statistics/assessments-and-premiums/provisional-average-assessment-rates',
};

function pension(base: number, p: PensionRates): number {
  if (base <= p.basicExemption) return 0;
  const tier1 = (Math.min(base, p.ympe) - p.basicExemption) * p.rate;
  const tier2 = base > p.ympe ? (Math.min(base, p.yampe) - p.ympe) * p.tier2Rate : 0;
  return tier1 + tier2;
}

/** Canada's employer cost rules for a given set of rates (real rates by default). */
export function caRules(rates: CaRates = CA_RATES_2026): CostRules {
  return {
    country: 'CA',
    taxYear: rates.taxYear,
    lines(base, regionCode) {
      const qc = regionCode === 'QC';
      const eiRate = qc ? rates.ei.employeeRateQC : rates.ei.employeeRate;
      const out: CostLine[] = [
        {
          key: 'pension',
          label: qc
            ? 'Quebec Pension Plan (employer share)'
            : 'Canada Pension Plan (employer share)',
          amount: pension(base, qc ? rates.qpp : rates.cpp),
        },
        {
          key: 'ei',
          label: 'Employment Insurance (employer share)',
          amount: Math.min(base, rates.ei.maxInsurable) * eiRate * EI_EMPLOYER_MULTIPLIER,
        },
      ];
      if (qc) {
        out.push({
          key: 'qpip',
          label: 'Quebec Parental Insurance Plan (employer share)',
          amount: Math.min(base, rates.qpip.maxInsurable) * rates.qpip.employerRate,
        });
      }
      const wc = rates.workersCompAvgRate[regionCode];
      if (wc != null) {
        out.push({
          key: 'workersComp',
          label: 'Workers’ compensation (provincial average)',
          amount: base * wc,
        });
      }
      return out;
    },
    included: [
      'Pay before tax',
      'Employer pension contributions (CPP, or QPP in Quebec)',
      'Employer Employment Insurance premiums',
      'Quebec Parental Insurance Plan in Quebec',
      'Workers’ compensation at the provincial average rate',
    ],
    notIncluded: [
      'Vacation pay and statutory holidays beyond the yearly wage',
      'Health or dental benefits',
      'Provincial payroll or health taxes (for example the Ontario Employer Health Tax)',
      'Workers’ compensation in Yukon',
      'Hiring, training and equipment costs',
    ],
    notes: [
      'Workers’ compensation varies a lot by industry. This uses the provincial average.',
      'Pension and insurance amounts are capped each year at the published maximums.',
    ],
    sources: CA_SOURCES,
  };
}
