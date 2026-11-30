import type { Guide } from '../schema.ts';

export default {
  slug: 'reply-to-google-reviews',
  title: 'Reply to every Google review in a few minutes a week',
  summary:
    'People read how you answer reviews before they visit. An AI assistant drafts a short, warm reply to each review, and you check it and post it from your Google Business Profile.',
  area: 'customers',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A verified Google Business Profile (free). You can only reply once your business is verified.',
    'The Google account that manages that profile',
    'A free account with one AI assistant, such as Gemini, ChatGPT or Claude',
  ],
  tools: [
    {
      name: 'Google Business Profile',
      url: 'https://business.google.com/',
      kind: 'built-in',
      note: 'Where your reviews live and where you post replies. Free.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Can connect to your Business Profile and draft replies there. Only works if you manage one verified profile.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan is enough. You copy and paste reviews into it.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan is enough. You copy and paste reviews into it.',
    },
  ],
  steps: [
    {
      title: 'Open your reviews',
      body: 'Go to business.google.com and sign in with the Google account that manages your business. Select Read reviews. You will see every review, newest first.',
    },
    {
      title: 'Pick one assistant and start a chat',
      body: 'Open Gemini, ChatGPT or Claude in a new tab and start a new chat. A "prompt" is just the message you type to the assistant. Paste the prompt below and fill in the parts in square brackets.',
      example:
        'You help me reply to Google reviews for [your business name], a [what you do] in [your town]. Write replies that are warm, short (two or three sentences) and sound like a real owner, not a company. Thank the person by first name. Mention one detail from their review. Never offer refunds, discounts or free items. If the review is negative, apologise once, do not argue, and invite them to contact us at [your business email]. I will paste reviews one at a time. Reply only with the text I should post.',
    },
    {
      title: 'Paste one review and get a draft',
      body: "Copy the text of one review and paste it into the chat with the reviewer's first name. Read the draft the assistant writes.",
    },
    {
      title: 'Fix anything that is not true',
      body: 'Change any detail that is wrong for your business. If the reply sounds stiff, type "Make it more casual" or "Make it shorter" and the assistant will rewrite it.',
    },
    {
      title: 'Post the reply',
      body: 'Back on your reviews, next to the review, select Reply. Paste your reply and select Reply again. Google checks replies before they show, which usually takes a few minutes. The reviewer gets a notification.',
    },
    {
      title: 'Or let Gemini work inside your profile',
      body: 'If you use Gemini and manage only one verified Business Profile, go to gemini.google.com, signed in with the same Google account, and ask "Show me my newest Google reviews". If it offers to connect Google Business Profile, follow the on-screen steps. Then ask it to draft replies. Read each one before you approve it.',
      tip: 'If Gemini does not seem to use your profile, add @Google Business Profile to your message.',
    },
    {
      title: 'Make it a weekly habit',
      body: 'Pick a time each week, for example Monday morning, and answer every new review. Keep the same chat (rename it "Review replies") so the assistant keeps your style.',
    },
  ],
  checks: [
    'Read every reply before you post it. Assistants sometimes add details that are not true.',
    'Paste only the review text and first name. Never paste customer phone numbers, emails, addresses or order details.',
    'Replies that all sound the same look fake. Change a few words in each one so it sounds like you.',
    'For a review that mentions an injury, illness or a legal threat, write the reply yourself or get advice first.',
  ],
  sources: [
    {
      title: 'Google Business Profile Help: Manage customer reviews',
      url: 'https://support.google.com/business/answer/3474050',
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
  priority: 10,
} satisfies Guide;
