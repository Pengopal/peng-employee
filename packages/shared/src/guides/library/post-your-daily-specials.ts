import type { Guide } from '../schema.ts';

export default {
  slug: 'post-your-daily-specials',
  title: 'Post your daily specials in five minutes every morning',
  summary:
    'Regulars check Instagram and Facebook to see what is on today. Take one photo, let an AI assistant write the caption, drop it on a ready-made Canva template, and post or schedule it from Meta Business Suite before you open.',
  area: 'marketing',
  sectors: ['food-drink'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A phone with a camera and good daylight near a window',
    'A Facebook Page and an Instagram business account, connected to each other',
    'A free Canva account and a free AI assistant',
  ],
  tools: [
    {
      name: 'Meta Business Suite',
      url: 'https://business.facebook.com/',
      kind: 'app',
      note: 'Free. Posts and schedules to Facebook and Instagram at once.',
    },
    {
      name: 'Canva',
      url: 'https://www.canva.com/',
      kind: 'app',
      note: 'Free plan has specials-board templates; some photos and features are paid.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Writes the caption from your photo.',
    },
  ],
  steps: [
    {
      title: 'Make one template, once',
      body: 'In Canva, search "daily specials" or "menu board", pick a square or portrait design you like, and change the colours and fonts to match your sign. Save it. Every day you only change the photo and the words.',
    },
    {
      title: 'Take the photo',
      body: 'Plate the special near a window, shoot from above or at a low angle, and fill the frame with the food. Take three and keep the best.',
    },
    {
      title: 'Let the assistant write the caption',
      body: 'Open ChatGPT, attach the photo, and paste this.',
      example:
        "Write an Instagram and Facebook caption for today's special at [your place name] in [neighbourhood]. The dish is [name], made with [main ingredients]. It is available [until it runs out / lunch only]. Keep it under 40 words, friendly, one emoji at most, and end with a short call to visit. Add five local hashtags, including our town. Do not mention prices or ingredients I did not list.",
    },
    {
      title: 'Drop it on your template',
      body: 'Open your Canva template, replace the photo and the dish name, and download it as a PNG or JPG.',
    },
    {
      title: 'Post or schedule it',
      body: 'In Meta Business Suite, choose Create post, tick both Facebook and Instagram, add the image and caption, and press Publish, or Schedule to set a time such as half an hour before you open.',
    },
    {
      title: 'Batch the week when you can',
      body: 'If your specials are planned, do the whole week on Sunday: five photos, five captions, five scheduled posts. Use the Business Suite planner to see the week at a glance.',
    },
  ],
  checks: [
    'Check every caption against the real dish: ingredients and allergens must be right.',
    'If the special sells out, edit or delete the post so customers do not come in for nothing.',
    'Only post photos of staff or customers with their permission.',
  ],
  sources: [
    {
      title: 'Meta Business Help Center: Create, schedule and manage posts in Business Suite',
      url: 'https://www.facebook.com/business/help/609176706604372',
      kind: 'vendor',
    },
    {
      title: 'Meta Business Help Center: Best practices for using the calendar in Business Suite',
      url: 'https://www.facebook.com/business/help/1170295510042639',
      kind: 'vendor',
    },
    {
      title: 'Canva user reviews on G2',
      url: 'https://www.g2.com/products/canva/reviews',
      kind: 'reviews',
    },
    {
      title: 'Facebook for business user reviews on Capterra',
      url: 'https://www.capterra.com/p/213257/Facebook/reviews/',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 2,
} satisfies Guide;
