import type { Guide } from '../schema.ts';

export default {
  slug: 'keep-your-google-listing-fresh',
  title: 'Keep your Google listing up to date with weekly posts',
  summary:
    'Most local customers find you on Google Search and Maps. Correct hours and a fresh weekly post make your listing look active. An AI assistant writes the posts; you add a photo and publish in a few minutes.',
  area: 'marketing',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A verified Google Business Profile (free)',
    'A recent photo for each post',
    'A free AI assistant, such as Gemini, ChatGPT or Claude',
  ],
  tools: [
    {
      name: 'Google Business Profile',
      url: 'https://business.google.com/',
      kind: 'built-in',
      note: 'Free. Edit hours, photos and posts.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Free plan. Can connect to your Business Profile to draft posts and update details, if you manage one verified profile.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, for drafting posts you paste in.',
    },
  ],
  steps: [
    {
      title: 'Fix the basics first',
      body: 'Go to business.google.com, open your profile, and choose Edit profile. Check your hours (including holiday hours), phone, website, booking link, categories and description. Wrong hours are the most common complaint in local reviews.',
    },
    {
      title: 'Get four weeks of post ideas',
      body: 'Ask your assistant for a month of short posts.',
      example:
        'Write four short Google Business Profile update posts (under 900 characters each) for [your business name], a [what you do] in [your town], one per week for [month]. Ideas to use: [seasonal items, new services, a tip customers value, behind-the-scenes]. Each post: a clear first line, two or three short sentences, and a suggested button (Book, Order, Learn more or Call). Do not put a phone number in the text. Do not invent prices or offers.',
    },
    {
      title: 'Add a post',
      body: 'In your Business Profile, select Posts (or Add update), then Add post, and choose Update (or Offer or Event if it fits). Add your photo, paste the text, pick a button and link, and select Post.',
      tip: 'Google may reject posts with a phone number in the text. Use the Call button instead.',
    },
    {
      title: 'Add photos regularly',
      body: 'Each month, add a few new photos of your work, products, team or space under Photos. Listings with recent, real photos get more clicks.',
    },
    {
      title: 'Or let Gemini do the updates',
      body: 'If you manage one verified profile, open gemini.google.com with the same Google account and ask, for example, "Update my Business Profile hours for the holidays: closed on [dates]" or "Draft this week\'s Business Profile post about [topic]". Check what it shows you before you confirm.',
    },
    {
      title: 'Put it in your calendar',
      body: 'Set a weekly ten-minute reminder: one post, check new reviews, check hours. Old posts are archived automatically after a while, so posting weekly keeps your listing looking alive.',
    },
  ],
  checks: [
    'Check holiday and seasonal hours each month. Changing them is quick; a customer arriving to a locked door is not.',
    'Read every post before publishing. Assistants can add offers or details that are not true.',
    'Use your own photos, not AI-made ones of your products or premises.',
  ],
  sources: [
    {
      title: 'Google Business Profile Help: Create and manage posts on your Business Profile',
      url: 'https://support.google.com/business/answer/7342169',
      kind: 'vendor',
    },
    {
      title: 'Google Business Profile Help: Manage your Business Profile with the Gemini web app',
      url: 'https://support.google.com/business/answer/17142585',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 17,
} satisfies Guide;
