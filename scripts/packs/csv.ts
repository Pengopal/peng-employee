import { createReadStream, readFileSync } from 'node:fs';
import { parse as parseStream } from 'csv-parse';
import { parse } from 'csv-parse/sync';

export type CsvRecord = Record<string, string>;

/** Read a whole CSV file (UTF-8, BOM stripped) into records keyed by header. For small files. */
export function readCsv(path: string): CsvRecord[] {
  return parse(readFileSync(path, 'utf8'), {
    bom: true,
    columns: true,
    relax_column_count: true,
    skip_empty_lines: true,
  });
}

/** Stream a large CSV file record by record. */
export async function* streamCsv(
  path: string,
  encoding: BufferEncoding = 'utf8',
): AsyncGenerator<CsvRecord> {
  const parser = createReadStream(path, { encoding }).pipe(
    parseStream({ bom: true, columns: true, relax_column_count: true, skip_empty_lines: true }),
  );
  for await (const record of parser) yield record as CsvRecord;
}

/** Trim and collapse whitespace. Raw files are untrusted, so strip control characters too. */
export function clean(s: string | undefined): string {
  return (s ?? '')
    .replace(/\s+/g, ' ')
    .replace(/\p{Cc}/gu, '')
    .trim();
}

/** A number from a CSV cell, or null for blank / NA / non-numeric cells. */
export function num(s: string | undefined): number | null {
  const t = clean(s);
  if (t === '' || /^n\/?a$/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}
