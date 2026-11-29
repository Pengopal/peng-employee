import { join } from 'node:path';
import { clean, readCsv } from '../csv.ts';
import type { ParsedIndustry } from '../types.ts';

const EXAMPLE_TYPES = new Set(['Illustrative example(s)', 'All examples', 'Inclusion(s)']);
const MAX_EXAMPLES = 25;

/**
 * NAICS Canada 2022 v1.0: the 6-digit industries with their definitions and examples.
 * Expects `naics-2022-structure.csv` and `naics-2022-element.csv` in `dir`.
 */
export function parseIndustry(dir: string): ParsedIndustry[] {
  const examples = new Map<string, string[]>();
  for (const r of readCsv(join(dir, 'naics-2022-element.csv'))) {
    const code = clean(r['Code']);
    const text = clean(r['Element Description']);
    if (!/^\d{6}$/.test(code) || !EXAMPLE_TYPES.has(clean(r['Element Type Label'])) || !text) {
      continue;
    }
    const list = examples.get(code) ?? [];
    if (!list.includes(text) && list.length < MAX_EXAMPLES) list.push(text);
    examples.set(code, list);
  }

  return readCsv(join(dir, 'naics-2022-structure.csv'))
    .filter((r) => /^\d{6}$/.test(clean(r['Code'])))
    .map((r) => {
      const code = clean(r['Code']);
      return {
        code,
        title: clean(r['Class title']),
        definition: clean(r['Class definition']),
        examples: examples.get(code) ?? [],
      };
    });
}
