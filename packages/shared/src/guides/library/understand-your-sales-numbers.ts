import type { Guide } from '../schema.ts';

export default {
  slug: 'understand-your-sales-numbers',
  title: 'Find out what sells best and when, from your own sales data',
  summary:
    'Your till or online shop already records every sale. Export it, ask an AI assistant plain questions about it, and learn your busiest hours, best sellers and slow days without building a spreadsheet yourself.',
  area: 'money',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'some',
  youNeed: [
    'Access to your point-of-sale, online shop or booking system, with permission to export reports',
    'A computer',
    'A free AI assistant that accepts spreadsheet files, such as ChatGPT, Claude or Gemini',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan accepts spreadsheet and CSV files, with daily limits.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan accepts spreadsheet and CSV files, with daily limits.',
    },
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free. To open the export, remove private columns and make simple charts.',
    },
    {
      name: 'Microsoft Excel',
      url: 'https://www.microsoft.com/microsoft-365/excel',
      kind: 'built-in',
      note: 'If you already have it. Copilot in Excel needs a Microsoft 365 plan that includes it.',
    },
  ],
  steps: [
    {
      title: 'Export your sales',
      body: 'In your point-of-sale or shop system (for example Square, Shopify, Clover or your booking tool), open Reports or Sales, pick the last three months, and choose Export or Download as CSV or Excel. A CSV is a plain spreadsheet file.',
    },
    {
      title: 'Remove anything private',
      body: 'Open the file in Google Sheets or Excel. Delete columns with customer names, emails, phone numbers, addresses or card details. Keep the date and time, item, quantity, price and total. Save it as a new file.',
    },
    {
      title: 'Upload it and ask for a summary',
      body: 'In ChatGPT or Claude, start a new chat, attach the cleaned file and paste the prompt below.',
      example:
        'This is my sales export for [your business name], a [what you do]. Please: (1) tell me in plain words my top ten items by money taken and by number sold, (2) my busiest and quietest days of the week and hours of the day, (3) anything that changed a lot from month to month. Show the numbers you used in a small table for each answer, and say which columns you used so I can check.',
    },
    {
      title: 'Ask your own questions',
      body: 'Keep asking in plain words, such as "Which items do people buy together?", "What sells on rainy weekdays?" (if you give it dates you know were rainy) or "Which items make little money and take up time?".',
    },
    {
      title: 'Check one answer yourself',
      body: 'Pick one result, for example the top item, and check it in your spreadsheet with a filter or sum. If it does not match, tell the assistant and ask it to recheck. This tells you how far to trust the rest.',
    },
    {
      title: 'Turn it into one decision',
      body: 'Ask: "Based on this, suggest three small changes I could try next month, such as staffing hours, a menu or stock change, or a promotion on quiet days." Pick one, try it for a month, and compare the next export.',
    },
  ],
  checks: [
    'Assistants make maths and reading mistakes with big files. Always check one or two numbers yourself before acting.',
    'Never upload customer names, contact details or card data. Delete those columns first.',
    'Free plans limit file size and the number of uploads per day. Export one quarter at a time if the file is large.',
  ],
  sources: [
    {
      title: 'OpenAI Help: Data analysis with ChatGPT (file uploads)',
      url: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt',
      kind: 'vendor',
    },
    {
      title: 'Claude Help: Uploading files to Claude',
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
  priority: 18,
} satisfies Guide;
