import type { CostLine, CostRules } from './core.ts';

export interface GbRates {
  /** Tax year starting in April of this year (2026 = 2026 to 2027). */
  taxYear: number;
  /** Class 1 secondary (employer) National Insurance, above the secondary threshold. */
  employerNi: { rate: number; secondaryThreshold: number };
  /** Workplace pension minimum employer share on qualifying earnings, for staff earning over the trigger. */
  pension: { rate: number; trigger: number; lower: number; upper: number };
  /** Employment Allowance: the most an eligible employer can take off its yearly NI bill. */
  employmentAllowance: number;
}

/** 2026 to 2027 employer rates. Every figure comes from the source listed in `GB_SOURCES`. */
export const GB_RATES_2026: GbRates = {
  taxYear: 2026,
  employerNi: { rate: 0.15, secondaryThreshold: 5000 },
  pension: { rate: 0.03, trigger: 10000, lower: 6240, upper: 50270 },
  employmentAllowance: 10500,
};

const GB_SOURCES: Record<string, string> = {
  employerNI: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027',
  pension:
    'https://www.gov.uk/government/publications/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-202627/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-202627',
  employmentAllowance: 'https://www.gov.uk/claim-employment-allowance',
};

const money = (n: number) => `£${n.toLocaleString('en-GB')}`;

/** United Kingdom employer cost rules for a given set of rates (real rates by default). */
export function gbRules(rates: GbRates = GB_RATES_2026): CostRules {
  const { employerNi: ni, pension } = rates;
  return {
    country: 'GB',
    taxYear: rates.taxYear,
    lines(base) {
      const out: CostLine[] = [
        {
          key: 'employerNI',
          label: 'Employer National Insurance',
          amount: Math.max(base - ni.secondaryThreshold, 0) * ni.rate,
        },
      ];
      if (base > pension.trigger) {
        out.push({
          key: 'pension',
          label: 'Workplace pension (employer minimum)',
          amount:
            Math.min(Math.max(base - pension.lower, 0), pension.upper - pension.lower) *
            pension.rate,
        });
      }
      return out;
    },
    included: [
      'Pay before tax',
      'Employer National Insurance',
      'The minimum employer pension payment for staff who must be enrolled',
    ],
    notIncluded: [
      'Benefits such as private health cover',
      'Statutory sick, maternity and paternity pay',
      'Apprenticeship Levy (only for large employers)',
      'Overtime',
      'Hiring, training and equipment costs',
    ],
    notes: [
      `If you qualify for the Employment Allowance, your National Insurance bill may be lower (by up to ${money(rates.employmentAllowance)} a year).`,
      `Pension is ${pension.rate * 100}% of pay between ${money(pension.lower)} and ${money(pension.upper)}, for staff earning over ${money(pension.trigger)} a year.`,
    ],
    sources: GB_SOURCES,
  };
}
