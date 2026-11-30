import type { Guide } from '../schema.ts';

export default {
  slug: 'reorder-stock-from-your-sales-export',
  title: "Know what to reorder from your till's sales export",
  summary:
    'Your till already knows what sells. Export sales and stock levels, and an AI assistant ranks your best and slowest sellers, flags what will run out soon, and drafts a reorder list, so cash is not tied up in stock that sits.',
  area: 'operations',
  sectors: ['retail'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'some',
  youNeed: [
    'An item sales export and a stock-on-hand export from your till or shop system (Square, Shopify, Lightspeed, Clover and others export to CSV or Excel)',
    'Supplier lead times: how many days each supplier takes to deliver',
    'ChatGPT or Claude (free plans can read spreadsheets, with limits)',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan reads CSV and Excel files with daily limits; paid plans allow more.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free. Keep the reorder list here.',
    },
  ],
  steps: [
    {
      title: 'Export two files',
      body: 'From your till or shop back office, export (1) item sales for the last 8 to 12 weeks and (2) current stock on hand. Remove any customer details. Save both as CSV or Excel.',
    },
    {
      title: 'Ask for a sales ranking',
      body: 'Upload both files and paste this.',
      example:
        'These are my item sales and stock-on-hand exports. For each item, work out average units sold per week, current stock, and weeks of stock left at that rate. Rank items from fastest to slowest selling. Show the table, and list separately: items with less than [3] weeks of stock left, and items that have not sold at all in this period. Do not guess about items not in the files.',
    },
    {
      title: 'Add lead times and draft the order',
      body: 'Tell it your suppliers\' lead times and say: "Draft a reorder list that brings each fast item up to [6] weeks of stock, grouped by supplier." Check the quantities against case sizes and minimum orders.',
    },
    {
      title: 'Deal with slow sellers',
      body: 'Ask: "For the items that have not sold, suggest ways to move them: bundles, a display change, a markdown, or returning to the supplier." Pick what fits your shop.',
    },
    {
      title: 'Check the numbers on a few items',
      body: "Pick three items you know well and check the assistant's weekly average against the export yourself. If it is wrong, tell it exactly what is wrong and ask it to redo the table.",
    },
    {
      title: 'Repeat every month',
      body: 'Save your prompts in a note. Each month, export fresh files and run the same prompts, so reordering takes minutes, not an afternoon.',
    },
  ],
  checks: [
    'Spreadsheet analysis can go wrong with messy exports. Check a few items by hand before placing a large order.',
    'Seasonal items need judgement: a slow month for coats is not a reason to drop them.',
    'Remove customer names, emails and card details from exports before uploading.',
  ],
  sources: [
    {
      title: 'OpenAI Help Center: Data analysis with ChatGPT',
      url: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt',
      kind: 'vendor',
    },
    {
      title: 'Claude Help Center: Upload files to Claude',
      url: 'https://support.anthropic.com/en/articles/8241126-uploading-files-to-claude',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 2,
} satisfies Guide;
