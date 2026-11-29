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

async function* xlsxRows(path: string): AsyncGenerator<{ sheet: number; cells: string[] }> {
  const ExcelJS = require('exceljs') as ExcelJsModule;
  const reader = new ExcelJS.stream.xlsx.WorkbookReader(path, {
    sharedStrings: 'cache',
    worksheets: 'emit',
    styles: 'ignore',
    hyperlinks: 'ignore',
  });
  let sheet = 0;
  for await (const ws of reader) {
    for await (const row of ws) {
      // exceljs rows are 1-based: values[0] is always empty.
      yield { sheet, cells: row.values.slice(1).map((v) => cellText(v)) };
    }
    sheet++;
  }
}

/**
 * Read a table from a CSV or an XLSX file, keyed by header. Government spreadsheets open with title lines and
 * often a notes sheet, so the header row is the first row (on any sheet) whose first cell is `firstHeader`, and
 * the table ends with that sheet.
 * Raw files are untrusted: every value is cleaned before use (see `clean`).
 */
export async function* readTable(path: string, firstHeader: string): AsyncGenerator<CsvRecord> {
  if (extname(path).toLowerCase() === '.csv') {
    yield* streamCsv(path);
    return;
  }
  let header: string[] | null = null;
  let headerSheet = -1;
  for await (const { sheet, cells } of xlsxRows(path)) {
    if (!header) {
      if (clean(cells[0]) === firstHeader) {
        header = cells.map((c) => clean(c));
        headerSheet = sheet;
      }
      continue;
    }
    if (sheet !== headerSheet) break;
    if (cells.every((c) => clean(c) === '')) continue;
    const rec: CsvRecord = {};
    header.forEach((h, i) => {
      if (h) rec[h] = cells[i] ?? '';
    });
    yield rec;
  }
  if (!header) throw new Error(`No header row starting with "${firstHeader}" in ${path}`);
}
