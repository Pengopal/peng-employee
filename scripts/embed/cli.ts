/**
 * Embed industries or one country's occupations and write SQL for the `vector` table.
 *
 *   vp run @peng/scripts#embed -- --kind industry --dir ../../peng-data-raw/industry --out out/industry-vectors.sql
 *   vp run @peng/scripts#embed -- --kind occupation --pack ca --dir ../../peng-data-raw/ca --out out/ca-vectors.sql
 *
 * Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (a token with Workers AI read) in the environment.
 * They are never printed or written anywhere. `--fake` uses deterministic non-semantic vectors for offline runs.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { cliArgs } from '../src/cli-args.ts';
import {
  fakeEmbedder,
  industryText,
  occupationText,
  restEmbedder,
  type Embedder,
} from '@peng/shared';
import { parseCaOccupations } from '../packs/ca/parse.ts';
import { parseGbOccupations } from '../packs/gb/parse.ts';
import { parseIndustry } from '../packs/industry/parse.ts';
import { parseUsOccupations } from '../packs/us/parse.ts';
import type { ParsedOccupation } from '../packs/types.ts';
import { buildVectorSql } from './vector-sql.ts';

const BATCH = 50;
const OCCUPATIONS: Record<
  string,
  { country: string; parse: (dir: string) => ParsedOccupation[] | Promise<ParsedOccupation[]> }
> = {
  ca: { country: 'CA', parse: parseCaOccupations },
  us: { country: 'US', parse: parseUsOccupations },
  gb: { country: 'GB', parse: parseGbOccupations },
};

const { values } = parseArgs({
  args: cliArgs(),
  options: {
    kind: { type: 'string' },
    pack: { type: 'string' },
    dir: { type: 'string' },
    out: { type: 'string' },
    fake: { type: 'boolean', default: false },
  },
});

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const { kind, pack, dir, out, fake } = values;
if ((kind !== 'industry' && kind !== 'occupation') || !dir || !out) {
  fail(
    'Usage: --kind <industry|occupation> [--pack <ca|us|gb>] --dir <raw folder> --out <file.sql> [--fake]',
  );
}

let embedder: Embedder;
if (fake) {
  embedder = fakeEmbedder();
} else {
  const accountId = process.env['CLOUDFLARE_ACCOUNT_ID'];
  const token = process.env['CLOUDFLARE_API_TOKEN'];
  if (!accountId || !token) {
    fail(
      'Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in this shell first (see docs/SETUP.md).',
    );
  }
  embedder = restEmbedder(accountId, token);
}

let country: string;
let items: { code: string; text: string }[];
if (kind === 'industry') {
  country = '*';
  items = parseIndustry(resolve(dir)).map((i) => ({ code: i.code, text: industryText(i) }));
} else {
  const source = pack ? OCCUPATIONS[pack] : undefined;
  if (!source) fail(`Unknown pack "${pack}". Known: ${Object.keys(OCCUPATIONS).join(', ')}`);
  country = source.country;
  items = (await source.parse(resolve(dir))).map((o) => ({
    code: o.code,
    text: occupationText(o),
  }));
}

const vectors: { code: string; vector: Float32Array }[] = [];
let chars = 0;
for (let i = 0; i < items.length; i += BATCH) {
  const batch = items.slice(i, i + BATCH);
  const embedded = await embedder.embed(batch.map((b) => b.text));
  batch.forEach((b, j) => vectors.push({ code: b.code, vector: embedded[j]! }));
  chars += batch.reduce((s, b) => s + b.text.length, 0);
  console.log(`embedded ${vectors.length}/${items.length}`);
}

const { sql, rowWrites } = buildVectorSql(kind, country, vectors);
mkdirSync(dirname(resolve(out)), { recursive: true });
writeFileSync(resolve(out), sql);
console.log(`${kind} ${country}: ${vectors.length} vectors with ${embedder.model}`);
console.log(
  `about ${Math.round(chars / 4).toLocaleString('en')} input tokens; rowWrites: ${rowWrites}`,
);
console.log(`Wrote ${resolve(out)}`);
