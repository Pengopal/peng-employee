import type { Guide } from '../schema.ts';

export default {
  slug: 'keep-a-simple-customer-list',
  title: 'Keep one customer list so nobody falls through the cracks',
  summary:
    'Quotes not followed up and regulars not thanked are lost money. A free customer list (called a CRM) keeps every customer, conversation and follow-up in one place, and reminds you who to contact next.',
  area: 'customers',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'an-afternoon',
  skill: 'some',
  youNeed: [
    'Your customer details wherever they are now: phone contacts, email, a notebook, an old spreadsheet',
    'A free HubSpot account, or a Google account for Google Sheets',
  ],
  tools: [
    {
      name: 'HubSpot free CRM',
      url: 'https://www.hubspot.com/products/crm',
      kind: 'app',
      note: 'Free plan for a small team with a contact limit. Phone app included. Paid upgrades are optional.',
    },
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free. A simple spreadsheet list is enough if you have fewer than a few hundred customers.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, to write follow-up messages. Never paste the full list into it.',
    },
  ],
  steps: [
    {
      title: 'Decide what to track',
      body: 'Keep it small: name, how to contact them (with their permission), what they bought or asked about, the date of last contact, the next step and when. More columns means you will stop updating it.',
    },
    {
      title: 'Option A: a spreadsheet',
      body: 'In Google Sheets, make columns for the items above, plus "Status" (New, Quoted, Customer, Regular). Select the header row and choose Data, then Create a filter, so you can sort by next-step date. Each morning, sort by that date and work down the list.',
    },
    {
      title: 'Option B: HubSpot free CRM',
      body: 'Sign up at hubspot.com for the free CRM. Go to Contacts and choose Import to upload a spreadsheet of your customers, or add them one by one. Install the HubSpot phone app so you can add notes after a call.',
    },
    {
      title: 'Track quotes as deals',
      body: 'In HubSpot, open Deals and create one for each quote you send, with the amount and the stage (Quote sent, Won, Lost). The pipeline view shows what is waiting on a reply.',
    },
    {
      title: 'Set a follow-up for every open quote',
      body: 'On each contact or deal, create a Task with a due date, such as "Call back about kitchen quote". HubSpot sends you a reminder. In a spreadsheet, the next-step date does the same job.',
    },
    {
      title: 'Write follow-ups quickly',
      body: "Ask your assistant for a short, friendly follow-up. Give it the job, not the customer's personal details.",
      example:
        'Write a short, friendly follow-up text message from [your name] at [your business name] to a customer who got a quote for [job] [how many] days ago. Ask if they have any questions and offer to talk. No pressure, under 300 characters.',
    },
    {
      title: 'Spend ten minutes a day on it',
      body: 'After each call or job, add one line of notes. Each morning, do the follow-ups due today. That habit is what makes the list pay.',
    },
  ],
  checks: [
    'Only store what you need, and only contact people in ways they agreed to. Privacy law in all three countries expects this.',
    'Never paste your whole customer list into an AI assistant.',
    'HubSpot reviewers say the free plan is generous but it keeps suggesting paid upgrades. You do not need them for this.',
  ],
  sources: [
    {
      title: 'HubSpot: free CRM software',
      url: 'https://www.hubspot.com/products/crm',
      kind: 'vendor',
    },
    {
      title: 'Google Docs Editors Help: Sort and filter your data',
      url: 'https://support.google.com/docs/answer/3540681',
      kind: 'vendor',
    },
    {
      title: 'HubSpot CRM user reviews on G2',
      url: 'https://www.g2.com/products/hubspot-crm/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 19,
} satisfies Guide;
