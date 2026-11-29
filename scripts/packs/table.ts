import { createRequire } from 'node:module';
import { extname } from 'node:path';
import { clean, streamCsv, type CsvRecord } from './csv.ts';

// exceljs is CommonJS; load it the Node way so the ESM scripts can use its streaming reader.
const require = createRequire(import.meta.url);
type Cell = unknown;
interface ExcelRow {
  values: Cell[];
}
interface ExcelSheet extends AsyncIterable<ExcelRow> {
  name?: string;
}
interface ExcelJsModule {
  stream: {
    xlsx: {
      WorkbookReader: new (path: string, opts: Record<string, string>) => AsyncIterable<ExcelSheet>;
    };
  };
}

/** One cell as text: rich text joined, formulas by their result, dates as ISO strings. */
function cellText(v: Cell): string {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) return v.toISOString();
  if (typeof v === 'object') {
    const o = v as { richText?: { text: string }[]; result?: unknown; text?: unknown };
    if (o.richText) return o.richText.map((t) => t.text).join('');
    if (o.result !== undefined) return cellText(o.result);
    if (o.text !== undefined) return cellText(o.text);
    return '';
  }
  return String(v as string | number | boolean);
}

async function* xlsxRows(path: string): AsyncGenerator<string[]> {
  const ExcelJS = require('exceljs') as ExcelJsModule;
  const reader = new ExcelJS.stream.xlsx.WorkbookReader(path, {
    sharedStrings: 'cache',
    worksheets: 'emit',
    styles: 'ignore',
    hyperlinks: 'ignore',
  });
  // Only the first sheet: the data. Later sheets are notes.
  for await (const sheet of reader) {
    for await (const row of sheet) {
      // exceljs rows are 1-based: values[0] is always empty.
      yield row.values.slice(1).map((v) => cellText(v));
    }
    return;
  }
}

/**
 * Read a table from a CSV or the first sheet of an XLSX file, keyed by header. Government spreadsheets open
 * with title lines, so the header row is the first row whose first cell is `firstHeader`.
 * Raw files are untrusted: every value is cleaned before use (see `clean`).
 */
export async function* readTable(path: string, firstHeader: string): AsyncGenerator<CsvRecord> {
  if (extname(path).toLowerCase() === '.csv') {
    yield* streamCsv(path);
    return;
  }
  let header: string[] | null = null;
  for await (const cells of xlsxRows(path)) {
    if (!header) {
      if (clean(cells[0]) === firstHeader) header = cells.map((c) => clean(c));
      continue;
    }
    if (cells.every((c) => clean(c) === '')) continue;
    const rec: CsvRecord = {};
    header.forEach((h, i) => {
      if (h) rec[h] = cells[i] ?? '';
    });
    yield rec;
  }
  if (!header) throw new Error(`No header row starting with "${firstHeader}" in ${path}`);
}
