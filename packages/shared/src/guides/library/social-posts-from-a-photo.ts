import type { Guide } from '../schema.ts';

export default {
  slug: 'social-posts-from-a-photo',
  title: 'Turn one phone photo into a week of social media posts',
  summary:
    'Take a photo of your work or products, let an AI assistant write the captions, and schedule a week of Facebook and Instagram posts in one sitting with Meta Business Suite, for free.',
  area: 'marketing',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A Facebook Page, and an Instagram business account connected to it if you use Instagram',
    'A few clear photos from your phone (your work, your products, your team, with their permission)',
    'A free account with an AI assistant that accepts photos, such as ChatGPT, Gemini or Claude',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan accepts photos and writes captions.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Free plan accepts photos and writes captions.',
    },
    {
      name: 'Meta Business Suite',
      url: 'https://business.facebook.com/',
      kind: 'built-in',
      note: 'Free. Schedules posts to Facebook and Instagram from one place, on desktop or the mobile app.',
    },
    {
      name: 'Canva',
      url: 'https://www.canva.com/',
      kind: 'app',
      note: 'Optional. Free plan for adding your logo or a text banner to a photo.',
    },
  ],
  steps: [
    {
      title: 'Take five good photos',
      body: 'Use daylight, keep the background tidy, and take each photo close up. One product, one finished job, one behind-the-scenes, one of your space, one of a happy customer (ask them first).',
    },
    {
      title: 'Ask the assistant for captions',
      body: 'Open ChatGPT or Gemini, start a new chat, attach your photos with the paperclip or plus button, and paste the prompt below.',
      example:
        "I run [your business name], a [what you do] in [your town]. My customers are [who they are]. For each photo I attached, write one Instagram and Facebook caption: two or three short sentences in a friendly local voice, one simple call to action (visit, call, book or order), and three to five relevant hashtags including [your town]. Do not invent prices, offers or facts I did not give you. This week's news: [anything new, such as a seasonal item or new opening hours].",
    },
    {
      title: 'Edit the captions in your own words',
      body: 'Read each caption. Fix anything that is not true and add a personal detail only you know. Ask "Make number 3 shorter" or "Less salesy" to adjust.',
    },
    {
      title: 'Add your logo if you like',
      body: 'Optional: in Canva, choose Create a design, then Instagram Post, upload your photo, and add your logo or a short line of text. Download it to your phone or computer.',
    },
    {
      title: 'Schedule the posts',
      body: 'Go to business.facebook.com (or open the Meta Business Suite app). Select Create post. Choose your Facebook Page, your Instagram account, or both. Add the photo and paste the caption. Instead of Publish, choose Schedule (on the app: Schedule for later), pick the day and time, and confirm.',
      tip: 'Spread the five posts over the week at times your customers are online, such as lunchtime or early evening.',
    },
    {
      title: 'Check the calendar',
      body: 'Open Planner (desktop) or Posts and stories, then Calendar (app) to see the week. Click any post to change it before it goes out.',
    },
    {
      title: 'Reply to comments',
      body: 'Comments and messages arrive in the Inbox in Meta Business Suite. Answering within a day matters more than posting often.',
    },
  ],
  checks: [
    "Get permission before posting photos of customers or staff, and never post children without a parent's clear consent.",
    'Read every caption before scheduling. Assistants can invent details such as offers or opening hours.',
    'Do not use AI-made pictures of your products or work as if they were real photos. Customers notice, and it can break advertising rules.',
  ],
  sources: [
    {
      title:
        'Meta Business Help Center: Schedule posts and stories on the Business Suite mobile app',
      url: 'https://www.facebook.com/business/help/609176706604372',
      kind: 'vendor',
    },
    {
      title: 'Meta Business Help Center: Best practices for using the calendar in Business Suite',
      url: 'https://www.facebook.com/business/help/1170295510042639',
      kind: 'vendor',
    },
    {
      title: 'Meta for Business user reviews on Capterra',
      url: 'https://www.capterra.com/p/213257/Facebook/reviews/',
      kind: 'reviews',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 11,
} satisfies Guide;
