import type { Guide } from '../schema.ts';

export default {
  slug: 'take-clean-product-photos-on-your-phone',
  title: 'Take clean product photos on your phone for your shop and social media',
  summary:
    'Good photos sell. You do not need a studio: daylight, a sheet of white card and your phone get you most of the way, and free or low-cost AI tools remove messy backgrounds in one tap.',
  area: 'marketing',
  sectors: ['retail'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'A phone with a decent camera',
    'A window with daylight, a large sheet of white card or paper, and something to bounce light (a second white card)',
    'A free Canva account or the eBay app for background clean-up',
  ],
  tools: [
    {
      name: 'Canva',
      url: 'https://www.canva.com/',
      kind: 'app',
      note: 'Free plan for layouts; the one-tap background remover is on paid plans.',
    },
    {
      name: 'eBay app photo editor',
      url: 'https://www.ebay.com/sellercenter/listings/photo-tips',
      kind: 'app',
      note: 'Free background tools when you list on eBay.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Upload a test photo and ask what to improve.',
    },
  ],
  steps: [
    {
      title: 'Build a simple corner',
      body: 'Put a table next to a window. Curve a sheet of white card from the wall down onto the table so there is no line behind the product. Prop a second white card on the opposite side to fill shadows.',
    },
    {
      title: 'Set up the phone',
      body: 'Turn off the flash. Clean the lens. Hold the phone level with the product, or use a cheap phone stand, and tap on the product to focus.',
    },
    {
      title: 'Take a standard set',
      body: 'For each product take the same shots in the same order: front, back, side, a close-up of the detail or label, and one in use or styled. Keeping the same set makes your shop look tidy.',
    },
    {
      title: 'Ask an assistant for feedback',
      body: 'Upload two or three test photos to ChatGPT and ask: "I am photographing [product] for my online shop. What would make these photos better: light, angle, background or framing? Be specific."',
    },
    {
      title: 'Clean up backgrounds',
      body: "If the background is messy, use a background remover: Canva's (paid plans) or the eBay app's photo editor if you list there. Many phones also let you lift the subject out of a photo; check your phone's help page.",
    },
    {
      title: 'Keep files organised',
      body: 'Name each photo with the product code and shot (for example "mug-blue-front.jpg") and keep them in one shared folder, so you can reuse them on your website, marketplaces and social posts.',
    },
  ],
  checks: [
    'Photos must show the real product, including colour and any marks. Over-edited photos lead to returns.',
    'Do not use AI to add features the product does not have, or to make it look bigger or better than it is.',
    "Only use other people's photos with permission; supplier images may need a licence.",
  ],
  sources: [
    {
      title: 'eBay Seller Center: Take great photos',
      url: 'https://www.ebay.com/sellercenter/listings/photo-tips',
      kind: 'vendor',
    },
    {
      title: 'Canva Help Center: AI access and limits on each plan',
      url: 'https://www.canva.com/help/ai-access/',
      kind: 'vendor',
    },
    {
      title: 'Canva user reviews on G2',
      url: 'https://www.g2.com/products/canva/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 5,
} satisfies Guide;
