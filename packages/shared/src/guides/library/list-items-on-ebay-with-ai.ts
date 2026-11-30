import type { Guide } from '../schema.ts';

export default {
  slug: 'list-items-on-ebay-with-ai',
  title: 'Sell slow or extra stock on eBay with AI-written listings',
  summary:
    'eBay reaches buyers far beyond your street. Its app can suggest a description from your photos and listing details and clean up photo backgrounds, so listing an item takes minutes. You check every detail before it goes live.',
  area: 'marketing',
  sectors: ['retail'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'An eBay account set up for selling (a business account if you sell regularly)',
    'The eBay app on your phone',
    'The items, good light and a plain background',
  ],
  tools: [
    {
      name: 'eBay app',
      url: 'https://pages.ebay.com/sellingwithai/',
      kind: 'app',
      note: 'Free to list a set number of items each month; eBay takes a fee when an item sells.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Optional, for titles and answering buyer questions.',
    },
  ],
  steps: [
    {
      title: 'Pick what to list',
      body: "Start with stock that has not sold in your shop for a few months, or end-of-line items. Check eBay's sold listings for similar items to see what they really sell for.",
    },
    {
      title: 'Take clear photos',
      body: "Use daylight and a plain background. Take the front, back, sides, labels and any marks or damage. eBay's own photo tips page shows what works.",
    },
    {
      title: 'Start the listing in the app',
      body: 'Tap Selling, then List an item. Scan the barcode or type what it is, choose the closest match, add your photos, and fill in the item details (brand, size, condition).',
    },
    {
      title: 'Use the AI description, then edit it',
      body: 'Where the app offers it, tap the option to use an AI description. Read it carefully: remove anything not true for your item, and add the condition, measurements and any flaws in your own words.',
    },
    {
      title: 'Tidy photo backgrounds if needed',
      body: 'In the photo editor, use the background tool to make the background white or plain. Do not hide marks or damage; buyers can return items that do not match the photos.',
    },
    {
      title: 'Set price, postage and returns, then list',
      body: 'Choose a price from the sold listings you checked, set postage, and choose your returns policy. Review the fees eBay shows before you list.',
    },
  ],
  checks: [
    'eBay says sellers are responsible for listing accuracy. Check the AI description against the item every time.',
    'Read the fees and the selling limits for your account before you list in bulk.',
    'Regular sellers are a business on eBay and must follow consumer rules on returns for their country.',
  ],
  sources: [
    {
      title: 'eBay: Selling is now even easier with AI',
      url: 'https://pages.ebay.com/sellingwithai/',
      kind: 'vendor',
    },
    {
      title: 'eBay Seller Center: Take great photos',
      url: 'https://www.ebay.com/sellercenter/listings/photo-tips',
      kind: 'vendor',
    },
    {
      title: 'eBay app user reviews on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.ebay.mobile',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 4,
} satisfies Guide;
