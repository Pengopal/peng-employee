import type { Guide } from '../schema.ts';

export default {
  slug: 'send-a-monthly-email-newsletter',
  title: 'Send a short monthly email to your regular customers',
  summary:
    'An email once a month brings regulars back. An AI assistant drafts it from a few notes, and a free email tool sends it to everyone who signed up, with an unsubscribe link built in.',
  area: 'marketing',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Email addresses of customers who agreed to hear from you (a sign-up sheet, a form on your website, or a checkbox at checkout)',
    'A free account with an email marketing tool, such as Brevo or MailerLite',
    'A free AI assistant, such as ChatGPT or Claude',
  ],
  tools: [
    {
      name: 'Brevo',
      url: 'https://www.brevo.com/',
      kind: 'app',
      note: 'Free plan with a daily sending limit and a small Brevo badge on your emails.',
    },
    {
      name: 'MailerLite',
      url: 'https://www.mailerlite.com/',
      kind: 'app',
      note: 'Free plan for small lists. Its built-in AI writer is on paid plans, so draft in a free assistant.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, for drafting the email.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, for drafting the email.',
    },
  ],
  steps: [
    {
      title: 'Only email people who said yes',
      body: 'Anti-spam laws in Canada (CASL), the US (CAN-SPAM) and the UK (PECR and UK GDPR) all expect consent and an easy way to unsubscribe. Start collecting sign-ups: a sheet at the counter, a form on your website, or a checkbox when people book or buy.',
    },
    {
      title: 'Create a free account and import your list',
      body: 'Sign up for Brevo or MailerLite. Find Contacts (Brevo) or Subscribers (MailerLite) and choose to import. You can paste emails or upload a spreadsheet. Confirm that these people agreed to get your emails when it asks.',
    },
    {
      title: "Jot down this month's news",
      body: 'Write three or four notes: something new, something seasonal, a tip your customers would value, and one thing you want them to do (visit, book, order). Then ask your assistant to turn them into an email.',
      example:
        'Write a short monthly email for customers of [your business name], a [what you do] in [your town]. Tone: warm and personal, like a note from the owner. Under 200 words. Give me three subject line options, then the email: a friendly opening, these updates [your notes], and one clear button text for [the action]. Do not invent offers, prices or dates I did not give.',
    },
    {
      title: 'Build the email',
      body: "In your email tool, choose Create campaign (MailerLite) or Campaigns, then Create campaign (Brevo). Give it a name, pick your list, paste a subject line, and choose the drag and drop editor. Pick a simple template, paste your text into the blocks, add one photo, and set the button's link.",
    },
    {
      title: 'Send a test to yourself',
      body: 'Use Send test (or Preview and test). Open it on your phone. Check the links, the spelling, and that your business address and the unsubscribe link appear at the bottom (the tool adds them, but check they are right).',
    },
    {
      title: 'Schedule it',
      body: 'Choose a regular time, for example the first Tuesday of the month at 10 in the morning, and schedule the campaign.',
    },
    {
      title: 'See what worked',
      body: "A few days later, open the campaign report to see how many people opened it and clicked. Ask your assistant for next month's ideas based on what got the most clicks.",
    },
  ],
  checks: [
    'Never buy or copy email lists. Sending to people who did not sign up breaks anti-spam law in all three countries.',
    'Read the draft before sending. Assistants can invent offers or dates.',
    "Free plans change often, and reviewers mention new limits appearing. Check your tool's pricing page once a year.",
  ],
  sources: [
    {
      title: 'MailerLite Help: How to use the drag and drop editor',
      url: 'https://www.mailerlite.com/help/how-to-use-the-drag-and-drop-editor',
      kind: 'vendor',
    },
    {
      title: 'Brevo pricing: what the free plan includes',
      url: 'https://www.brevo.com/pricing/',
      kind: 'vendor',
    },
    {
      title: "Government of Canada: Canada's anti-spam legislation",
      url: 'https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en',
      kind: 'independent',
    },
    {
      title: 'MailerLite user reviews on Capterra',
      url: 'https://www.capterra.com/p/136603/MailerLite/reviews/',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 25,
} satisfies Guide;
