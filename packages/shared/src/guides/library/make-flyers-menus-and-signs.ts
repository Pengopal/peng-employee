import type { Guide } from '../schema.ts';

export default {
  slug: 'make-flyers-menus-and-signs',
  title: 'Make flyers, price lists and signs that look professional',
  summary:
    'Start from a ready-made design, let AI write the words, and print or share the result. You get a clean flyer, sign or price list in under an hour without hiring a designer.',
  area: 'marketing',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A free Canva account',
    'Your logo (a photo of your sign works to start) and one or two good photos',
    'The facts that must be on it: name, what you offer, hours, address, how to contact you',
  ],
  tools: [
    {
      name: 'Canva',
      url: 'https://www.canva.com/',
      kind: 'app',
      note: 'Free plan includes thousands of templates and a small monthly allowance of AI uses. Some templates and images are paid (marked with a crown).',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, for writing and shortening the words.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, for writing and shortening the words.',
    },
  ],
  steps: [
    {
      title: 'Write the words first',
      body: 'Short words sell better on paper. Open ChatGPT or Claude and paste the prompt below.',
      example:
        'Write the text for a [flyer / window sign / price list / menu board] for [your business name], a [what you do] in [your town]. Aim: [for example, get new customers to try our weekday lunch]. Include only these facts: [list them]. Give me: a headline of six words or fewer, one short supporting line, three bullet points, and a call to action. Plain, friendly words. Do not add any facts or offers I did not give you.',
    },
    {
      title: 'Pick a template in Canva',
      body: 'Sign in at canva.com. In the search bar, type what you are making, such as "flyer", "price list", "menu" or "poster". Choose a template you like. Avoid ones marked with a crown if you want to stay free.',
    },
    {
      title: 'Put in your words and photos',
      body: "Click each piece of text in the template and replace it with yours. To add photos, choose Uploads on the left, upload yours, and drag a photo onto the template's picture to swap it.",
    },
    {
      title: 'Match your brand colours',
      body: 'Click a coloured shape or text and pick the colour square in the top bar. Use the colours from your sign or logo. Two or three colours look more professional than many.',
    },
    {
      title: 'Check it like a customer',
      body: 'Zoom out. Can someone read the headline from across the street? Are the hours, address and phone number right? Read every number twice.',
    },
    {
      title: 'Download or print',
      body: 'Select Share, then Download. Choose PDF Print for printing at home or at a print shop, or PNG for posting online. Canva can also print and deliver for you, which is a paid service.',
    },
  ],
  checks: [
    'Check every price, date, time and phone number yourself. A typo on a printed flyer is costly.',
    "Only use photos you took or images from Canva's own library. Do not copy pictures from other websites.",
    "Canva's free AI uses are limited each month, and reviewers say the limit runs out quickly. Write the words in a free assistant instead to save them.",
  ],
  sources: [
    {
      title: 'Canva Help Center: AI access and limits on each plan',
      url: 'https://www.canva.com/help/ai-access/',
      kind: 'vendor',
    },
    {
      title: 'Canva pricing: what the free plan includes',
      url: 'https://www.canva.com/pricing/',
      kind: 'vendor',
    },
    {
      title: 'Canva user reviews on G2',
      url: 'https://www.g2.com/products/canva/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 20,
} satisfies Guide;
