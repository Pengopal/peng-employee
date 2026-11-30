import type { Guide } from '../schema.ts';

export default {
  slug: 'plan-a-year-of-promotions',
  title: 'Plan a year of shop promotions in one afternoon',
  summary:
    'Promotions planned the week before rarely work. An AI assistant builds a twelve-month calendar around holidays, local events and your own quiet months, with ideas and stock and staff reminders, which you put into your calendar once.',
  area: 'marketing',
  sectors: ['retail'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Your busy and quiet months (your sales report by month helps)',
    'Local events that bring people to your area: markets, festivals, school terms',
    'A free AI assistant and Google Calendar (or any calendar)',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Google Calendar',
      url: 'https://calendar.google.com/',
      kind: 'built-in',
      note: 'Free. Set reminders weeks ahead of each promotion.',
    },
  ],
  steps: [
    {
      title: 'Give the assistant your year',
      body: 'Paste this with your facts.',
      example:
        'I run [shop name], a [type of shop] in [town, province or state, country]. Customers are mostly [who]. Our busiest months are [months] and quietest are [months]. Local events: [list]. Plan a 12-month promotions calendar for next year. For each month give: the key dates and holidays that matter for my country and region, one or two promotion ideas that fit my shop, and when to order stock and plan staff. Mark any date you are unsure of with CHECK. Do not suggest discounts deeper than I could afford; ask me first.',
    },
    {
      title: 'Check the dates',
      body: "Holidays like Thanksgiving, Mother's Day and bank holidays fall on different dates in Canada, the US and the UK. Check every date marked CHECK, and any you are not sure of, against an official calendar.",
    },
    {
      title: 'Pick what fits',
      body: 'Cross out ideas that do not suit your shop or margins. Keep a few strong promotions rather than one every week.',
    },
    {
      title: 'Put it in your calendar with lead time',
      body: 'For each promotion, add three events in Google Calendar: order stock (usually 6 to 8 weeks before), prepare displays and posts (2 weeks before), and the promotion itself.',
    },
    {
      title: 'Prepare the content in batches',
      body: 'A month ahead, ask the assistant for the window sign text, social posts and email for that promotion (see the guides on flyers and social posts).',
    },
    {
      title: 'Review what worked',
      body: 'After each promotion, note the sales compared with the same period last year. Next year, keep what worked and drop what did not.',
    },
  ],
  checks: [
    'Check every holiday date for your own country and region; assistants mix up Canadian, US and UK dates.',
    'Promotions must follow pricing rules: "was" prices and "sale" claims must be genuine.',
    'Keep a margin check on every discount before you commit to it.',
  ],
  sources: [
    {
      title: 'Google Calendar Help: Create an event',
      url: 'https://support.google.com/calendar/answer/72143',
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
