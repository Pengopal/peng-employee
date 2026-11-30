import type { Guide } from '../schema.ts';

export default {
  slug: 'instant-answers-on-facebook-and-instagram',
  title: 'Send instant answers to common questions on Facebook and Instagram',
  summary:
    'Customers who message your Facebook Page or Instagram account get an answer right away, even after hours, for questions like hours, location and booking. You set it up once in Meta Business Suite, for free.',
  area: 'customers',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A Facebook Page for your business',
    'For Instagram: a business or creator Instagram account connected to that Page',
    'A computer for the first setup (some options only appear on desktop)',
  ],
  tools: [
    {
      name: 'Meta Business Suite',
      url: 'https://business.facebook.com/',
      kind: 'built-in',
      note: 'Free. One inbox for Facebook, Instagram and (if connected) WhatsApp messages.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan is enough to write the short answers.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan is enough to write the short answers.',
    },
  ],
  steps: [
    {
      title: 'Write your answers first',
      body: 'Open ChatGPT or Claude and paste the prompt below with your details. Automated replies must be short, so ask for answers under 400 characters.',
      example:
        'Write short, friendly automated replies (under 400 characters each) for my business [your business name], a [what you do] in [your town]. I need: (1) a welcome message for anyone who messages us for the first time, (2) an away message for when we are closed, saying when we will reply, (3) answers to these questions: [your top questions, such as hours, location, booking, delivery]. Facts: [your hours, address, booking link or phone, delivery areas]. No emojis overload, one at most.',
    },
    {
      title: 'Open the inbox automations',
      body: 'On a computer, go to business.facebook.com and choose your business. Select Inbox in the left menu, then Automations. You will see options such as Instant reply, Away message, Frequently asked questions and Custom keywords.',
    },
    {
      title: 'Turn on an instant reply',
      body: 'Select Instant reply. Turn it on, choose the channels (Messenger, Instagram), paste your welcome message, and select Save changes. It is sent the first time someone messages you.',
    },
    {
      title: 'Set an away message for closed hours',
      body: 'Back in Automations, select Away message. Turn it on, set the times you are closed, paste your away message and save.',
    },
    {
      title: 'Add your common questions',
      body: 'Select Frequently asked questions (if your account shows it). Add each question as a customer would tap it, such as "What are your hours?", paste the answer, and save. Customers see these as buttons when they start a chat.',
      tip: 'If you do not see Frequently asked questions, use Custom keywords instead: a reply is sent when a message contains the exact word you choose, such as "hours" or "price". Keyword replies are only on the desktop version.',
    },
    {
      title: 'Test it',
      body: 'Ask a friend to message your Page and your Instagram account. Check that each answer arrives and reads well. Fix anything in Automations.',
    },
    {
      title: 'Answer the rest yourself',
      body: 'Automations only cover the easy questions. Check the Inbox each day for anything that needs a real answer, and update the automated answers when your hours or prices change.',
    },
  ],
  checks: [
    'Keep the answers up to date. A wrong opening time sent automatically is worse than no answer.',
    'Keyword replies only fire on an exact match, so test the words customers really use.',
    'Meta moves menus around often, and reviewers complain about it. If a button has a different name, look for it under Inbox settings or Automations.',
    'Do not ask for card details, passwords or health information in a chat.',
  ],
  sources: [
    {
      title: 'Meta Business Help Center: About automated responses in Meta Business Suite Inbox',
      url: 'https://www.facebook.com/business/help/395965998733706',
      kind: 'vendor',
    },
    {
      title: 'Facebook Help: Create an automated Messenger greeting for your Page',
      url: 'https://www.facebook.com/help/www/1698046970464236',
      kind: 'vendor',
    },
    {
      title: 'Meta for Business user reviews on Capterra',
      url: 'https://www.capterra.com/p/213257/Facebook/reviews/',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 14,
} satisfies Guide;
