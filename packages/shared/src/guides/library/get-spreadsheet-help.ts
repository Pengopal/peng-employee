import type { Guide } from '../schema.ts';

export default {
  slug: 'get-spreadsheet-help',
  title: 'Get any spreadsheet formula or layout made for you',
  summary:
    'Price lists, stock counts, job costing, staff hours: spreadsheets run small businesses, but formulas are hard. Describe what you want in plain words, and an AI assistant writes the formula and tells you exactly where to paste it.',
  area: 'operations',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'some',
  youNeed: [
    'Google Sheets (free) or Microsoft Excel',
    'A free AI assistant, such as ChatGPT, Claude, Gemini or Copilot',
  ],
  tools: [
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free with a Google account.',
    },
    {
      name: 'Microsoft Excel',
      url: 'https://www.microsoft.com/microsoft-365/excel',
      kind: 'built-in',
      note: 'Free on the web with a Microsoft account; Copilot inside Excel needs a plan that includes it.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Writes formulas for both Sheets and Excel.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
  ],
  steps: [
    {
      title: 'Describe your sheet',
      body: 'Write down what is in each column, with the column letters, and the row where your data starts. For example: "A is the date, B is the product, C is quantity, D is price each, data starts in row 2".',
    },
    {
      title: 'Ask for the formula',
      body: 'Paste your description and what you want.',
      example:
        'I use [Google Sheets / Excel]. My columns: [describe, with letters]. Data starts in row [number]. I want [what you want, for example: column E to show the total for each row, and a cell that shows total sales for this month only]. Give me the exact formula, the cell to paste it in, and a one-line explanation in plain English. If I need to fill it down, tell me how.',
    },
    {
      title: 'Paste and fill down',
      body: 'Click the cell, paste the formula, and press Enter. To copy it down the column, click the cell, then drag the small square at its bottom right corner down.',
    },
    {
      title: 'Test it on a row you know',
      body: 'Check the answer on one row by working it out yourself with a calculator. If it is wrong, paste the formula and the wrong result back to the assistant and say what you expected.',
    },
    {
      title: 'Ask for a whole template',
      body: 'Assistants can design a whole sheet: "Design a simple stock-count sheet for a [your business] with columns for item, supplier, unit, count, reorder level, and a column that says REORDER when the count is at or below the reorder level. Give me the column headings and every formula."',
    },
    {
      title: 'Protect your formulas',
      body: 'Once a sheet works, protect the formula columns so staff only type in the input columns. In Google Sheets, select the columns, then Data, then Protect sheets and ranges.',
    },
  ],
  checks: [
    'Test every new formula on rows where you know the right answer before you rely on it for money, pay or tax.',
    'Formulas differ a little between Google Sheets and Excel. Always say which one you use.',
    'Paste column descriptions, not the real data, when it has customer or staff details.',
  ],
  sources: [
    {
      title: 'Google Docs Editors Help: Google Sheets function list',
      url: 'https://support.google.com/docs/table/25273',
      kind: 'vendor',
    },
    {
      title: 'Microsoft Support: Excel help and learning',
      url: 'https://support.microsoft.com/en-us/excel',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 27,
} satisfies Guide;
