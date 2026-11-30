/**
 * Check guide files before they are added to the library: the same rules as src/guides/library.test.ts, for files
 * named on the command line (or every file in src/guides/library/ when none are named).
 *
 *   vpx packages/shared/scripts/check-guide-files.ts packages/shared/src/guides/library/answer-reviews.ts
 */
import { readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { GuideSchema, type Guide } from '../src/guides/schema.ts';

const MAX_AGE_DAYS = 183;
const TRACKING = /[?&](utm_[a-z]+|ref|aff|affiliate|via)=|\/aff(iliate)?\//i;
const CURRENCY = /[$£€]\s?\d|\b(CA|US)\$\s?\d/;

function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}

const libDir = resolve(import.meta.dirname, '../src/guides/library');
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => resolve(f))
  : readdirSync(libDir)
      .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
      .map((f) => resolve(libDir, f));

let bad = 0;
for (const file of files) {
  const problems: string[] = [];
  const mod = (await import(pathToFileURL(file).href)) as { default?: Guide };
  const parsed = GuideSchema.safeParse(mod.default);
  if (!parsed.success) {
    for (const i of parsed.error.issues) problems.push(`schema: ${i.path.join('.')}: ${i.message}`);
  } else {
    const g = parsed.data;
    if (`${g.slug}.ts` !== basename(file)) problems.push(`file name must be ${g.slug}.ts`);
    for (const u of [...g.tools.map((t) => t.url), ...g.sources.map((s) => s.url)]) {
      if (TRACKING.test(u)) problems.push(`tracking in link: ${u}`);
    }
    if (!g.sources.some((s) => s.kind === 'reviews')) problems.push('no reviews source');
    const age = (Date.now() - Date.parse(`${g.checkedOn}T00:00:00Z`)) / 86_400_000;
    if (age > MAX_AGE_DAYS || age < -1) problems.push(`checkedOn out of range: ${g.checkedOn}`);
    for (const s of strings(g)) if (CURRENCY.test(s)) problems.push(`price: ${s.slice(0, 80)}`);
  }
  if (problems.length) {
    bad++;
    console.log(`FAIL ${basename(file)}\n  ${problems.join('\n  ')}`);
  } else console.log(`ok   ${basename(file)}`);
}
console.log(`${files.length - bad}/${files.length} ok`);
process.exitCode = bad ? 1 : 0;
