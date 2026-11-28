import type { CountryCode } from '../countries.ts';
import { caRules } from './ca.ts';
import type { CostRules } from './core.ts';

export * from './ca.ts';
export * from './core.ts';

/** Employer cost rules per country. US and GB are added with their country packs. */
export const COST_RULES: Partial<Record<CountryCode, CostRules>> = {
  CA: caRules(),
};
