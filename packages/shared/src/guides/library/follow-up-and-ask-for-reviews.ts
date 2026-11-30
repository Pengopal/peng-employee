import type { Guide } from '../schema.ts';

export default {
  slug: 'follow-up-and-ask-for-reviews',
  title: 'Follow up after every job and ask for a Google review',
  summary:
    'Most new trade customers check reviews first, and happy customers rarely leave one unless asked. Set up a few saved messages with your Google review link, and send the right one at the right moment after each job.',
  area: 'customers',
  sectors: ['trades'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A verified Google Business Profile',
    "Your phone's text or WhatsApp, or your email",
    'A free AI assistant to write the messages once',
  ],
  tools: [
    {
      name: 'Google Business Profile',
      url: 'https://business.google.com/',
      kind: 'built-in',
      note: 'Free. Gives you a review link and QR code.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Writes your follow-up messages.',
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
      title: 'Get your review link',
      body: 'Search for your business name on Google while signed in, or open your Business Profile. Choose Read reviews, then Get more reviews, and copy the link. On a computer you can also download a QR code for your van, invoices and cards.',
    },
    {
      title: 'Write three saved messages',
      body: 'Paste this into an assistant.',
      example:
        'Write three short text messages from [your name] at [business name], a [trade]: (1) the day after a job: thank you, check everything is working, and invite them to call with any problem; (2) a week later if they were happy: a polite ask for a Google review with [LINK], saying it helps a small local business; (3) a seasonal reminder for a check-up or service [for example, a boiler service each autumn]. Under 45 words each, warm and plain, no pressure.',
    },
    {
      title: 'Save them where you send from',
      body: 'Save them as text shortcuts on your phone, as WhatsApp Business quick replies, or as email templates, with your review link already in place.',
    },
    {
      title: 'Send the follow-up, then the ask',
      body: 'Send message 1 the day after each job. If the customer is happy, send message 2. If there is a problem, fix it first; never ask an unhappy customer for a review.',
    },
    {
      title: 'Reply to every review',
      body: 'Thank people by name and mention the job. For a bad review, reply calmly and offer to sort it out (see the guide on replying to Google reviews).',
    },
    {
      title: 'Keep a simple reminder list',
      body: 'Keep a list of customers who want a yearly service, with the month due. Each month, send the seasonal reminder to those customers.',
    },
  ],
  checks: [
    'Google does not allow offering discounts, gifts or payment in exchange for reviews, or asking only happy customers in a way that filters reviews. Ask everyone fairly.',
    'Only message customers who gave you their number for the job, and stop if they ask you to.',
    "Never write or buy fake reviews; it breaks Google's rules and consumer law.",
  ],
  sources: [
    {
      title: 'Google Business Profile Help: Create a link or QR code to request reviews',
      url: 'https://support.google.com/business/answer/16816815',
      kind: 'vendor',
    },
    {
      title: 'Google Business Profile Help: Tips to get more reviews',
      url: 'https://support.google.com/business/answer/7035772',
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
