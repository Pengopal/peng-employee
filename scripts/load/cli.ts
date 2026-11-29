/**
 * Turn raw country-pack files into one SQL file for D1.
 *
 *   vp run @peng/scripts#load -- --pack ca --dir ../../peng-data-raw/ca --version CA:jobbank-2026 --out out/ca.sql
 *   vp run @peng/scripts#load -- --pack us --dir ../../peng-data-raw/us --version US:oews-2025 --out out/us.sql
 *   vp run @peng/scripts#load -- --pack gb --dir ../../peng-data-raw/gb --version GB:ashe-2026p --out out/gb.sql
 *   vp run @peng/scripts#load -- --pack industry --dir ../../peng-data-raw/industry --version NAICS:2022-v1 --out out/industry.sql
 *
 * Then, from apps/api: wrangler d1 execute peng --remote --file ../../scripts/out/ca.sql
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { cliArgs } from '../src/cli-args.ts';
import { parseCa } from '../packs/ca/parse.ts';
import { parseGb } from '../packs/gb/parse.ts';
import { parseIndustry } from '../packs/industry/parse.ts';
import { parseUs } from '../packs/us/parse.ts';
import type { ParsedPack } from '../packs/types.ts';
import { buildIndustrySql, buildPackSql } from './build-sql.ts';

const PACKS: Record<string, (dir: string, version: string) => Promise<ParsedPack>> = {
  ca: parseCa,
  us: parseUs,
  gb: parseGb,
};

const { values } = parseArgs({
  args: cliArgs(),
  options: {
    pack: { type: 'string' },
    dir: { type: 'string' },
    version: { type: 'string' },
    out: { type: 'string' },
  },
});

const { pack, dir, version, out } = values;
if (!pack || !dir || !version || !out) {
  console.error(
    'Usage: --pack <ca|us|gb|industry> --dir <raw folder> --version <data version> --out <file.sql>',
  );
  process.exit(1);
}

let result: { sql: string; rowWrites: number };
let summary: string;
if (pack === 'industry') {
  const rows = parseIndustry(resolve(dir));
  result = buildIndustrySql(rows, version);
  summary = `${rows.length} industries`;
} else if (PACKS[pack]) {
  const parsed = await PACKS[pack](resolve(dir), version);
  result = buildPackSql(parsed);
  summary =
    `${parsed.occupations.length} occupations, ${parsed.wageSets.length} wage sets, ` +
    `${parsed.places.length} places`;
} else {
  console.error(`Unknown pack "${pack}". Known: industry, ${Object.keys(PACKS).join(', ')}`);
  process.exit(1);
}

mkdirSync(dirname(resolve(out)), { recursive: true });
writeFileSync(resolve(out), result.sql);
console.log(`${pack}: ${summary}`);
console.log(
  `rowWrites: ${result.rowWrites} (deleting the previous load costs about the same again)`,
);
console.log(`Wrote ${resolve(out)}`);
