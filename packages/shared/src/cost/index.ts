import type { CountryCode } from '../countries.ts';
import { caRules } from './ca.ts';
import type { CostRules } from './core.ts';
import { usRules } from './us.ts';

export * from './ca.ts';
export * from './core.ts';
export * from './us.ts';

/** Employer cost rules per country. GB is added with its country pack. */
export const COST_RULES: Partial<Record<CountryCode, CostRules>> = {
  CA: caRules(),
  US: usRules(),
};
