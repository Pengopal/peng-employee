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
  // Filled in with the US and UK packs (plan Tasks 15 and 16).
  US: [],
  GB: [],
};
