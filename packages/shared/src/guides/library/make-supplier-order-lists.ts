import type { Guide } from '../schema.ts';

export default {
  slug: 'make-supplier-order-lists',
  title: 'Turn a quick stock count into a supplier order list',
  summary:
    'Ordering from memory means running out of some things and wasting others. Count stock on your phone into a simple sheet, and the sheet works out what to order from each supplier, using a layout an AI assistant builds for you.',
  area: 'operations',
  sectors: ['food-drink'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'some',
  youNeed: [
    'A list of what you buy, who from, and in what pack size (a recent invoice from each supplier helps)',
    'Google Sheets on your phone and computer (free)',
    'A free AI assistant, such as ChatGPT or Claude',
  ],
  tools: [
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free. The phone app is fine for counting in the storeroom.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Builds the sheet and can read supplier invoices you upload.',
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
      title: 'Get your item list from invoices',
      body: 'Upload photos or PDFs of one recent invoice from each supplier and ask: "List every item on these invoices as a table with columns: item, supplier, pack size, unit. Do not include prices." Check the list and add anything missing.',
    },
    {
      title: 'Decide your par levels',
      body: 'For each item, write how much you want on the shelf after a delivery arrives (the "par"). Start with your best guess from experience; you will adjust it.',
    },
    {
      title: 'Ask for the order sheet',
      body: 'Paste this with your table.',
      example:
        'Design a Google Sheets stock and order sheet from this table. Columns: item, supplier, unit, pack size, par level, count (I type this), and to order. "To order" should be how many packs to order to get back up to par, rounded up to whole packs, and zero if we are at or above par. Add a second tab that shows the order for each supplier on its own. Give me the exact headings, every formula, and which cell each goes in.',
    },
    {
      title: 'Build it and test it',
      body: 'Create the sheet, paste the formulas, and test with made-up counts: an item at par should show zero, an item well below par should show the right number of packs.',
    },
    {
      title: 'Count, then send',
      body: 'Before each order day, walk the storeroom with the sheet open on your phone and type the counts in the order the shelves are laid out. Then open the supplier tab and copy the order into your email, text or supplier portal.',
    },
    {
      title: 'Adjust par levels monthly',
      body: 'If you keep running out, raise that item\'s par; if things go out of date, lower it. Ask the assistant: "Here are my counts for the last four weeks, which par levels look too high or too low?"',
    },
  ],
  checks: [
    'Test the formulas with numbers you can check in your head before you rely on them.',
    'Keep first-in, first-out rotation and use-by dates in mind; the sheet counts stock, it does not check dates.',
    'Leave supplier prices and account numbers out of the AI chat.',
  ],
  sources: [
    {
      title: 'Google Docs Editors Help: Google Sheets function list',
      url: 'https://support.google.com/docs/table/25273',
      kind: 'vendor',
    },
    {
      title: 'OpenAI Help Center: Data analysis with ChatGPT',
      url: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 3,
} satisfies Guide;
