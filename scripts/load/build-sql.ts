import { normalizeText } from '@peng/shared';
import type { ParsedIndustry, ParsedPack } from '../packs/types.ts';

/** Stay well under D1's 100k rows written per day on the free plan. */
export const MAX_ROW_WRITES = 90_000;
/** D1 caps one SQL statement at 100 KB; keep each multi-row insert well below that. */
const MAX_STATEMENT_BYTES = 60_000;

type SqlValue = string | number | boolean | null;

/** A SQL literal. Strings are single-quoted with `'` doubled; NUL characters are dropped. */
export function sqlValue(v: SqlValue): string {
  if (v === null) return 'NULL';
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) throw new Error(`Not a finite number: ${v}`);
    return String(v);
  }
  return `'${v.replaceAll('\u0000', '').replaceAll("'", "''")}'`;
}

const json = (v: unknown) => sqlValue(JSON.stringify(v));

/** Multi-row INSERT statements, split so none is larger than `MAX_STATEMENT_BYTES`. */
function inserts(table: string, columns: string[], rows: string[][]): string[] {
  const head = `INSERT INTO ${table} (${columns.join(', ')}) VALUES\n`;
  const out: string[] = [];
  let batch: string[] = [];
  let size = head.length;
  for (const row of rows) {
    const tuple = `(${row.join(', ')})`;
    if (batch.length > 0 && size + tuple.length > MAX_STATEMENT_BYTES) {
      out.push(head + batch.join(',\n') + ';');
      batch = [];
      size = head.length;
    }
    batch.push(tuple);
    size += tuple.length + 2;
  }
  if (batch.length > 0) out.push(head + batch.join(',\n') + ';');
  return out;
}

const setMeta = (key: string, value: string) =>
  `INSERT INTO meta (key, value) VALUES (${sqlValue(key)}, ${sqlValue(value)}) ` +
  `ON CONFLICT(key) DO UPDATE SET value = excluded.value;`;

function checkBudget(rowWrites: number): void {
  if (rowWrites > MAX_ROW_WRITES) {
    throw new Error(
      `This load writes ${rowWrites} rows, over the D1 write budget of ${MAX_ROW_WRITES}. Trim the place list.`,
    );
  }
}

/**
 * SQL that replaces one country's occupations, wages and places and records its data version.
 * `rowWrites` counts inserted rows plus one FTS row per place. Deleting the old rows costs about the same again.
 */
export function buildPackSql(pack: ParsedPack): { sql: string; rowWrites: number } {
  const c = sqlValue(pack.country);
  const rowWrites = pack.occupations.length + pack.wageSets.length + pack.places.length * 2 + 1;
  checkBudget(rowWrites);

  const statements = [
    `DELETE FROM wage_set WHERE country = ${c};`,
    `DELETE FROM occupation WHERE country = ${c};`,
    `DELETE FROM place WHERE country = ${c};`,
    ...inserts(
      'occupation',
      ['country', 'code', 'title', 'definition', 'example_titles', 'duties'],
      pack.occupations.map((o) => [
        c,
        sqlValue(o.code),
        sqlValue(o.title),
        sqlValue(o.definition),
        json(o.exampleTitles),
        sqlValue(o.duties),
      ]),
    ),
    ...inserts(
      'wage_set',
      ['country', 'occupation_code', 'data_version', 'source', 'ref_period', 'rows'],
      pack.wageSets.map((w) => [
        c,
        sqlValue(w.occupationCode),
        sqlValue(pack.dataVersion),
        sqlValue(w.set.source),
        sqlValue(w.set.refPeriod),
        json(w.set.rows),
      ]),
    ),
    ...inserts(
      'place',
      [
        'id',
        'country',
        'name',
        'name_normalized',
        'region_code',
        'region_name',
        'area_code',
        'area_name',
        'population',
      ],
      pack.places.map((p) => [
        sqlValue(p.id),
        c,
        sqlValue(p.name),
        sqlValue(normalizeText(p.name)),
        sqlValue(p.regionCode),
        sqlValue(p.regionName),
        sqlValue(p.areaCode),
        sqlValue(p.areaName),
        sqlValue(p.population),
      ]),
    ),
    setMeta(`dataVersion:${pack.country}`, pack.dataVersion),
  ];
  return { sql: statements.join('\n') + '\n', rowWrites };
}

/** SQL that replaces the shared industry list. */
export function buildIndustrySql(
  rows: ParsedIndustry[],
  dataVersion: string,
): { sql: string; rowWrites: number } {
  const rowWrites = rows.length + 1;
  checkBudget(rowWrites);
  const statements = [
    'DELETE FROM industry;',
    ...inserts(
      'industry',
      ['code', 'title', 'definition', 'examples'],
      rows.map((r) => [
        sqlValue(r.code),
        sqlValue(r.title),
        sqlValue(r.definition),
        json(r.examples),
      ]),
    ),
    setMeta('dataVersion:industry', dataVersion),
  ];
  return { sql: statements.join('\n') + '\n', rowWrites };
}
