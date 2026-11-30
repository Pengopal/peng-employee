import type { Guide } from '../schema.ts';

export default {
  slug: 'translate-customer-messages',
  title: 'Talk with customers who speak another language',
  summary:
    'Free translation apps now handle live, spoken conversations at the counter and written messages in more than seventy languages. Serve a customer in their own language without hiring an interpreter.',
  area: 'customers',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: ['A smartphone (Android or iPhone)', 'For written work: a computer or phone browser'],
  tools: [
    {
      name: 'Google Translate',
      url: 'https://translate.google.com/',
      kind: 'app',
      note: 'Free. The phone app has a Conversation mode for talking face to face.',
    },
    {
      name: 'DeepL',
      url: 'https://www.deepl.com/translator',
      kind: 'app',
      note: 'Free for text, and for a few documents a month. Often more natural for longer written messages.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Good for rewriting a translation so it sounds friendly and fits your business.',
    },
  ],
  steps: [
    {
      title: 'Install Google Translate on the shop phone',
      body: 'Install the free Google Translate app from the App Store or Google Play. Open it once so it can ask for microphone permission, and allow it.',
    },
    {
      title: 'Download the languages your customers speak',
      body: 'In the app, tap your profile picture or the menu, then look for Downloaded languages (sometimes under Settings). Download the languages you hear most. Typing and camera translation then work without internet. Spoken conversation still needs a connection.',
    },
    {
      title: 'Hold a spoken conversation',
      body: 'Tap Conversation. Pick the two languages at the bottom. Speak normally and pause; the app hears who is speaking and reads the translation aloud. Turn the phone so the customer can read it too. Use face-to-face mode, which splits the screen, if you stand across a counter.',
      tip: 'If the app mixes up who is talking, turn off Auto language detection and tap the microphone for the language you are about to speak.',
    },
    {
      title: 'Translate signs, menus and labels with the camera',
      body: 'Tap Camera and point it at the text. The translation appears on screen. This also works the other way: show a customer your printed menu or price list through the camera in their language.',
    },
    {
      title: 'Answer written messages',
      body: 'When a customer emails or messages in another language, paste the message into DeepL or Google Translate to read it. Write your answer in English, then translate it back.',
    },
    {
      title: 'Make the reply sound friendly',
      body: 'Machine translations can sound stiff. Paste your English answer into ChatGPT with this prompt.',
      example:
        'Translate this reply from [your business name] into [language]. Keep it warm, polite and simple, the way a small local business would write. Keep any times, dates and addresses exactly as written. Then translate your version back into English underneath so I can check the meaning. Reply: [paste your English reply]',
    },
    {
      title: 'Prepare your common phrases once',
      body: "Translate the five things you say most (welcome, prices, payment, opening hours, thank you) into your customers' main languages. Save them in your phone's notes, or print them and keep them by the till.",
    },
  ],
  checks: [
    'Check important details (prices, allergies, dates, amounts) by asking the customer to confirm, for example by pointing or writing it down. Translation apps can get things very wrong in noisy places.',
    'Never use a translation app for medical, legal or safety instructions without a professional check.',
    "Do not paste customers' card numbers, addresses or ID details into a translation website.",
  ],
  sources: [
    {
      title: 'Google Translate Help: Translate a bilingual conversation',
      url: 'https://support.google.com/translate/answer/6142474',
      kind: 'vendor',
    },
    {
      title: 'DeepL: document and text translation',
      url: 'https://www.deepl.com/en/translator/files',
      kind: 'vendor',
    },
    {
      title: 'Google Translate user reviews on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.translate',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 30,
} satisfies Guide;
