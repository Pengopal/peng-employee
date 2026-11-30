import type { Guide } from '../schema.ts';

export default {
  slug: 'take-orders-on-whatsapp-business',
  title: 'Take pre-orders and collection orders on WhatsApp Business',
  summary:
    'Customers already message you. The free WhatsApp Business app adds a menu catalogue, saved replies and an automatic message outside opening hours, so you can take orders by message without a website or extra fees.',
  area: 'customers',
  sectors: ['food-drink'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'A phone number for the business (it can be a second number; it cannot be one already on personal WhatsApp unless you move it)',
    'The WhatsApp Business app on that phone',
    'Photos of your main items and your opening hours',
  ],
  tools: [
    {
      name: 'WhatsApp Business app',
      url: 'https://whatsappbusiness.com/products/business-app-features/',
      kind: 'app',
      note: 'Free on Android and iPhone. Catalogue, quick replies, greeting and away messages.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Writes your item descriptions and saved replies.',
    },
  ],
  steps: [
    {
      title: 'Set up the business profile',
      body: 'Install WhatsApp Business, register your business number, and fill in the profile: name, address, hours, description and website if you have one.',
    },
    {
      title: 'Add your catalogue',
      body: 'Go to Settings, then Business tools, then Catalogue. Add each item you take orders for, with a photo, a name and a short description. Ask an assistant: "Write 20-word descriptions for these items: [list]. No claims I did not give you."',
    },
    {
      title: 'Write your saved replies',
      body: 'Ask an assistant to draft the messages you send again and again, then save each under Business tools, then Quick replies, with a short shortcut such as /confirm.',
      example:
        'Write short, friendly WhatsApp messages for [your place name]: (1) order received, we will confirm the collection time shortly; (2) order confirmed for [time], pay on collection or by [method]; (3) sorry, that item has sold out today, here is what we have instead; (4) how to find us and where to park. Under 35 words each, no emojis beyond one.',
    },
    {
      title: 'Turn on greeting and away messages',
      body: 'In Business tools, set a Greeting message for first-time customers (how to order, cut-off times) and an Away message for outside opening hours ("We are closed, we will reply when we open at [time]").',
    },
    {
      title: 'Tell customers',
      body: 'Add "Order on WhatsApp" with a QR code to your counter, menu and Google listing. In the app, Business tools has a short link and QR code you can share.',
    },
    {
      title: 'Keep orders organised',
      body: 'Use labels (such as New order, Confirmed, Collected) on each chat so nothing is missed in a busy hour. Check messages at set times, and write every order on your normal order pad or till.',
    },
  ],
  checks: [
    'Away messages are sent from your phone, so it needs to be on and online.',
    'Never ask for card numbers in chat. Take payment at collection or by a payment link from your card provider.',
    'Answer allergy questions from your allergen chart, not from memory.',
  ],
  sources: [
    {
      title: 'WhatsApp Business: Business app features',
      url: 'https://whatsappbusiness.com/products/business-app-features/',
      kind: 'vendor',
    },
    {
      title: 'WhatsApp Business user reviews on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.whatsapp.w4b',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 2,
} satisfies Guide;
