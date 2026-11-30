import type { Guide } from '../schema.ts';

export default {
  slug: 'plan-prep-to-cut-food-waste',
  title: 'Plan daily prep from your sales to cut food waste',
  summary:
    'Prepping the same amount every day means waste on quiet days and sell-outs on busy ones. Export a few weeks of sales from your till, and an AI assistant shows how much of each item you sell on each weekday, so your prep list matches real demand.',
  area: 'operations',
  sectors: ['food-drink'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'some',
  youNeed: [
    'An item sales export from your till or card system (Square, Clover, Lightspeed, SumUp and others can export to CSV or Excel), covering at least four weeks',
    'A simple waste log: what you threw away each day (a notebook is fine)',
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
      note: 'Free. Keep the prep list here.',
    },
  ],
  steps: [
    {
      title: 'Export item sales',
      body: "In your till or card system's back office, find the item sales report, choose the last four to eight weeks, split by day, and export it as CSV or Excel. Remove any customer names before you upload.",
    },
    {
      title: 'Ask for sales by weekday',
      body: 'Upload the file and paste this.',
      example:
        'This is my item sales export. For each item, show the average number sold on each day of the week, and the highest day in the period. Put it in a table I can copy into Google Sheets. Point out any days with unusual sales (holidays, events) and leave them out of the averages. Do not guess about items or days that are not in the file.',
    },
    {
      title: 'Add your waste log',
      body: 'Type in a week or two of waste ("Monday: 6 muffins, 1 tray of lasagne"). Ask: "Compare this waste with the weekday averages. Which items am I over-prepping, and on which days?"',
    },
    {
      title: 'Write the prep list',
      body: 'Ask the assistant to turn the averages into a prep list for each weekday, with a small buffer for your best sellers. Copy it into Google Sheets and print one per day for the kitchen.',
    },
    {
      title: 'Plan for what is left',
      body: "For items that still go spare, plan a use: tomorrow's soup, a staff meal, a late-day discount, or a food-waste app or local food charity. Ask the assistant for ideas that fit your menu.",
    },
    {
      title: 'Review every month',
      body: "Export the new month's sales and repeat. Seasons, weather and local events change demand, so the prep list should change too.",
    },
  ],
  checks: [
    'Check the averages against your own sense of the week before you change prep; the file can have gaps or refunds that skew numbers.',
    'Food safety comes first: never stretch use-by dates to reduce waste.',
    'Remove customer names and card details from exports before uploading.',
  ],
  sources: [
    {
      title: 'OpenAI Help Center: Data analysis with ChatGPT',
      url: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt',
      kind: 'vendor',
    },
    {
      title: 'WRAP: food and drink waste guidance for businesses',
      url: 'https://www.wrap.ngo/taking-action/food-drink',
      kind: 'independent',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 4,
} satisfies Guide;
