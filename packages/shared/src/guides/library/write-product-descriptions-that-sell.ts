import type { Guide } from '../schema.ts';

export default {
  slug: 'write-product-descriptions-that-sell',
  title: 'Write clear product descriptions for your online shop',
  summary:
    'Blank or copied descriptions lose sales and search traffic. Shopify has a free built-in writer, and any AI assistant can draft descriptions from your product facts, so every item gets a clear, honest description in minutes.',
  area: 'marketing',
  sectors: ['retail'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Your product facts: material, size, care, what it is for, who it suits',
    'An online shop (Shopify, Square Online, Wix, Etsy or similar), or a list to paste from',
    'A free AI assistant if your shop has no built-in writer',
  ],
  tools: [
    {
      name: 'Shopify Magic product descriptions',
      url: 'https://apps.shopify.com/built-in-features/magic-product-descriptions',
      kind: 'built-in',
      note: 'Included with Shopify plans at no extra cost.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Works for any shop: draft here and paste in.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
  ],
  steps: [
    {
      title: 'Write a short style guide once',
      body: 'Decide how your shop sounds and what every description must include, for example: one opening line on what it is for, three bullet points (material, size, care), and a line on who it suits. Write it in a note so you reuse it every time.',
    },
    {
      title: 'On Shopify: use the built-in writer',
      body: 'Open a product in your Shopify admin, give it a clear title, and type at least two key features. Click the generate text icon in the description toolbar, pick a tone, add special instructions from your style guide, then edit and save.',
    },
    {
      title: 'Any other shop: use an assistant',
      body: 'Paste your style guide and up to ten products at a time.',
      example:
        'Write product descriptions for my shop [name], which sells [what] to [who]. Style: [paste your style guide]. For each product, use only these facts: [product name, material, size, colour, care, use]. Under 80 words each. Do not invent materials, certifications, origins or claims like "best-selling". If a fact is missing, write [ADD: what is missing].',
    },
    {
      title: 'Check every fact',
      body: 'Read each description with the product in front of you. Fix sizes, materials and care instructions, and fill every [ADD] gap. Wrong facts lead to returns and complaints.',
    },
    {
      title: 'Add search words customers use',
      body: 'Ask: "What words would a shopper type into Google to find this product? Suggest a better product title and a 150-character search description." Use the ones that are true for your product.',
    },
    {
      title: 'Do your best sellers first',
      body: 'Start with the twenty products that sell most or get most views. Then work through the rest a batch at a time.',
    },
  ],
  checks: [
    'Product descriptions must be accurate: claims about materials, sizes, safety or origin must be true for your item.',
    "Do not copy another shop's or a manufacturer's description word for word.",
    'Read the text out loud once; if it sounds like an advert for any shop, add one detail only you would know.',
  ],
  sources: [
    {
      title: 'Shopify App Store: Shopify Magic for product descriptions',
      url: 'https://apps.shopify.com/built-in-features/magic-product-descriptions',
      kind: 'vendor',
    },
    {
      title: 'Shopify user reviews on G2',
      url: 'https://www.g2.com/products/shopify/reviews',
      kind: 'reviews',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 1,
} satisfies Guide;
