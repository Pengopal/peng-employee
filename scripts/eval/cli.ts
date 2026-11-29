/**
 * Run the golden set against a LOCAL API and report the industry hit rate and role precision@5 per country.
 *
 *   vp run @peng/scripts#eval -- --base-url http://127.0.0.1:8787 [--only CA] [--label groq] [--out out/eval.json]
 *
 * The API must run with real embeddings and the Turnstile test secret (see docs/SETUP.md). To score one LLM
 * provider, run the API with only that provider's key and pass its name as --label.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { IndustryMatchResponseSchema, PlaceSchema, PlanSchema } from '@peng/shared';
import { cliArgs } from '../src/cli-args.ts';
import {
  type CaseResult,
  type GoldenCase,
  TARGETS,
  allowedBaseUrl,
  parseGolden,
  planIndustry,
  scoreCase,
  summarize,
} from './run.ts';

/** Cloudflare's documented dummy token; only the always-passes test secret accepts it. */
const TEST_TOKEN = 'XXXX.DUMMY.TOKEN.XXXX';
const MAX_TRIES = 6;

const { values } = parseArgs({
  args: cliArgs(),
  options: {
    'base-url': { type: 'string', default: 'http://127.0.0.1:8787' },
    only: { type: 'string' },
    label: { type: 'string', default: 'default' },
    out: { type: 'string' },
  },
});

const base = values['base-url']!.replace(/\/$/, '');
if (!allowedBaseUrl(base)) {
  console.error('The eval only runs against a local API (localhost or 127.0.0.1).');
  process.exit(1);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** fetch JSON, waiting out the plan rate limit (429) instead of failing. */
async function call(path: string, body?: unknown): Promise<unknown> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(base + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: body === undefined ? {} : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status === 429 && attempt < MAX_TRIES) {
      await sleep(21_000);
      continue;
    }
    // Status only: the body could carry request details.
    if (!res.ok) throw new Error(`${path} answered ${res.status}`);
    return res.json();
  }
}

async function findPlace(c: GoldenCase): Promise<string> {
  const q = new URLSearchParams({ country: c.country, q: c.place });
  const places = PlaceSchema.array().parse(await call(`/api/places?${q.toString()}`));
  const hit = places.find((p) => p.name === c.place && p.regionCode === c.region);
  if (!hit) throw new Error(`place "${c.place}" (${c.region}) not found`);
  return hit.id;
}

async function runCase(c: GoldenCase): Promise<CaseResult> {
  const head = { id: c.id, country: c.country, vague: c.vague, degraded: false };
  try {
    const match = IndustryMatchResponseSchema.parse(
      await call('/api/industry/match', { country: c.country, description: c.description }),
    );
    if (c.vague) return { ...head, industryHit: match.needsMoreDetail, precisionAt5: null };

    const top = match.needsMoreDetail ? null : (match.top?.code ?? null);
    const plan = PlanSchema.parse(
      await call('/api/plans', {
        country: c.country,
        description: c.description,
        placeId: await findPlace(c),
        teamSize: c.teamSize,
        industryCode: planIndustry(c.naics, top),
        mode: 'ranked',
        turnstileToken: TEST_TOKEN,
      }),
    );
    const score = scoreCase(c, { topIndustry: top, roles: plan.roles.map((r) => r.code) });
    return { ...head, ...score, degraded: plan.degraded };
  } catch (e) {
    return { ...head, industryHit: false, precisionAt5: null, error: (e as Error).message };
  }
}

const golden = parseGolden(
  JSON.parse(readFileSync(new URL('./golden.json', import.meta.url), 'utf8')),
);
const cases = values.only ? golden.filter((c) => c.country === values.only) : golden;

const results: CaseResult[] = [];
for (const c of cases) {
  const r = await runCase(c);
  results.push(r);
  const p = r.precisionAt5 === null ? '' : ` p@5 ${r.precisionAt5.toFixed(1)}`;
  console.log(
    `${r.industryHit ? 'hit ' : 'miss'} ${c.id}${p}${r.degraded ? ' (degraded)' : ''}${r.error ? ` – ${r.error}` : ''}`,
  );
}

const summary = summarize(results);
const pct = (n: number | null) => (n === null ? '–' : `${Math.round(n * 100)}%`);
console.log(
  `\nLabel: ${values.label}. Targets: industry hit ≥ ${pct(TARGETS.industryHitRate)}, precision@5 ≥ ${TARGETS.precisionAt5}.`,
);
console.log('| Country | Cases | Industry hit | Precision@5 | Degraded | Meets targets |');
console.log('| ------- | ----- | ------------ | ----------- | -------- | ------------- |');
for (const [cc, s] of Object.entries(summary)) {
  console.log(
    `| ${cc} | ${s.cases} | ${pct(s.industryHitRate)} | ${s.precisionAt5?.toFixed(2) ?? '–'} | ${s.degraded} | ${s.meetsTargets ? 'yes' : 'no'} |`,
  );
}

if (values.out) {
  mkdirSync(dirname(resolve(values.out)), { recursive: true });
  writeFileSync(
    resolve(values.out),
    JSON.stringify({ label: values.label, summary, results }, null, 2),
  );
  console.log(`Wrote ${resolve(values.out)}`);
}
