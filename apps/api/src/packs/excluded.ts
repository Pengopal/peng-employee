import type { CountryCode } from '@peng/shared';

/**
 * Occupations that are never a small-business hire. Matched by exact title against the country's
 * occupation table, so they are left out of retrieval before the LLM sees the candidates.
 */
export const EXCLUDED_TITLES: Record<CountryCode, string[]> = {
  CA: [
    'Legislators',
    'Senior government managers and officials',
    'Commissioned officers of the Canadian Armed Forces',
    'Operations members of the Canadian Armed Forces',
    'Judges',
  ],
  // SOC 2018 titles. OEWS publishes no military occupations (55-xxxx), so none are listed.
  US: [
    'Legislators',
    'Judges, Magistrate Judges, and Magistrates',
    'Administrative Law Judges, Adjudicators, and Hearing Officers',
  ],
  // Filled in with the UK pack (plan Task 16).
  GB: [],
};
