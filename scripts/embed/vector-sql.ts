import { toBytes } from '@peng/shared';
import { MAX_ROW_WRITES, sqlValue } from '../load/build-sql.ts';

/** About 7 vectors of 1024 floats (8 KB of hex each) per statement, under D1's 100 KB statement cap. */
const MAX_STATEMENT_BYTES = 60_000;

const hex = (v: Float32Array) =>
  `X'${Array.from(toBytes(v), (b) => b.toString(16).padStart(2, '0')).join('')}'`;

/** SQL that replaces every vector of one kind and country. Industries use country '*'. */
export function buildVectorSql(
  kind: 'industry' | 'occupation',
  country: string,
  items: { code: string; vector: Float32Array }[],
): { sql: string; rowWrites: number } {
  const rowWrites = items.length;
  if (rowWrites > MAX_ROW_WRITES) throw new Error('Over the D1 write budget');
  const k = sqlValue(kind);
  const c = sqlValue(country);
  const head = 'INSERT INTO vector (kind, country, code, data) VALUES\n';
  const statements = [`DELETE FROM vector WHERE kind = ${k} AND country = ${c};`];
  let batch: string[] = [];
  let size = head.length;
  for (const item of items) {
    const tuple = `(${k}, ${c}, ${sqlValue(item.code)}, ${hex(item.vector)})`;
    if (batch.length > 0 && size + tuple.length > MAX_STATEMENT_BYTES) {
      statements.push(head + batch.join(',\n') + ';');
      batch = [];
      size = head.length;
    }
    batch.push(tuple);
    size += tuple.length + 2;
  }
  if (batch.length > 0) statements.push(head + batch.join(',\n') + ';');
  return { sql: statements.join('\n') + '\n', rowWrites };
}
