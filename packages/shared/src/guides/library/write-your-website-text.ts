import type { Guide } from '../schema.ts';

export default {
  slug: 'write-your-website-text',
  title: 'Write clear website text that brings in local customers',
  summary:
    'Your website should answer, in seconds, what you do, where, for whom and how to get in touch. An AI assistant interviews you and drafts each page, and you paste it into your website builder.',
  area: 'marketing',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Access to edit your website (for example Squarespace, Wix, GoDaddy or WordPress), or a plan to start one',
    'A free AI assistant, such as ChatGPT, Claude or Gemini',
    'Your real facts: services, areas you serve, hours, contact details, and two or three customer quotes (with permission)',
  ],
  tools: [
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan. A Project keeps your business facts for every page.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Squarespace',
      url: 'https://www.squarespace.com/',
      kind: 'app',
      note: 'Paid website builder, if you do not have a site yet. Wix and GoDaddy are similar.',
    },
  ],
  steps: [
    {
      title: 'Let the assistant interview you',
      body: 'Better questions give better text. Start a new chat (or a Project called "Website") and paste this.',
      example:
        'You are helping me write the website for [your business name], a [what you do] in [your town]. Before writing anything, interview me: ask me up to ten short questions, one at a time, about my customers, services, areas, prices policy, what makes us different, and common questions. Then wait for my answers.',
    },
    {
      title: 'Ask for the home page',
      body: 'After the interview, ask for the home page.',
      example:
        'Now write my home page: a headline that says what we do and where (under ten words), a two-sentence intro, three short sections on our main services, a "why choose us" list of three points using only facts I gave you, two customer quotes I provided, and a clear call to action ([call, book or visit]). Plain words, grade 8 reading level. Do not invent awards, years in business, guarantees or reviews.',
    },
    {
      title: 'Ask for the other key pages',
      body: 'Ask for each page in turn: Services (one short section per service), About (your story in the first person, under 200 words), FAQ (the eight questions customers really ask, from your interview answers), and Contact (address, hours, map, phone, email, booking link).',
    },
    {
      title: 'Make it sound like you',
      body: 'Read every page out loud. Change anything you would not say to a customer\'s face. Ask the assistant "Make this warmer and less salesy" or "Shorter" where needed.',
    },
    {
      title: 'Paste it into your website builder',
      body: 'Open your site editor, click each text block, and paste the new text. Put your town and main service in the page title and the first heading, because that is what people search for.',
    },
    {
      title: 'Check it on a phone',
      body: 'Most visitors use phones. Open your site on your phone: can you see what you do and how to contact you without scrolling far? Tap the phone number and booking link to check they work.',
    },
  ],
  checks: [
    'Check every fact. Assistants like to add claims such as "award-winning" or "since 1998". Delete anything not true.',
    "Google rewards helpful, original text written for people. Copying another business's site, or posting lots of AI text you have not checked, can hurt you.",
    "Only use customer quotes with the customer's permission.",
  ],
  sources: [
    {
      title: 'Google Search Central: Creating helpful, reliable, people-first content',
      url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
      kind: 'independent',
    },
    {
      title: 'Claude Help Center: What are projects?',
      url: 'https://support.anthropic.com/en/articles/9517075-what-are-projects',
      kind: 'vendor',
    },
    {
      title: 'Claude user reviews on G2',
      url: 'https://www.g2.com/products/claude-ai/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 23,
} satisfies Guide;
