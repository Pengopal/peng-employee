import type { Guide } from '../schema.ts';

export default {
  slug: 'write-menu-descriptions-and-allergen-notes',
  title: 'Write tempting menu descriptions and a clear allergen chart',
  summary:
    'Good menu words sell more of the dishes you want to sell, and a clear allergen chart protects your customers and your business. An AI assistant drafts both from your recipe cards; you check every allergen yourself against the official list for your country.',
  area: 'marketing',
  sectors: ['food-drink'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Your menu, and the recipe or ingredient list for each dish, including sauces and dressings',
    'The product labels of what you buy in (bread, sauces, stock), because hidden allergens are often there',
    'A free AI assistant, such as ChatGPT, Claude or Gemini',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. You can photograph recipe cards and labels and upload them.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Google Sheets',
      url: 'https://sheets.google.com/',
      kind: 'built-in',
      note: 'Free. Keep the allergen chart here so it is easy to update and print.',
    },
  ],
  steps: [
    {
      title: 'Write menu descriptions in your voice',
      body: 'Paste your current menu and this prompt. Ask for a few dishes at a time so you can check each one.',
      example:
        'Rewrite these menu descriptions for [your restaurant or cafe name], a [style of place] in [town]. Our customers are [who]. For each dish write one or two short lines, under 25 words, that say what it is, the key ingredients and how it is cooked, in a warm, plain voice. Do not invent ingredients, origins or claims like "award-winning" or "organic" unless I listed them. Dishes: [paste dish names and current descriptions].',
    },
    {
      title: 'Check every word against the real dish',
      body: 'Read each description with the recipe beside it. If it mentions anything not in the dish, cut it: a description that says "with toasted almonds" when there are none is an allergy risk, not just a mistake.',
    },
    {
      title: 'Build the allergen chart from the recipes',
      body: 'Upload photos of your recipe cards and the labels of bought-in products, then paste this.',
      example:
        'Make a table for an allergen chart. Rows: each dish. Columns: each allergen on the official list for [Canada / the US / the UK], which I will check. For each dish, mark which allergens appear in the ingredients and labels I gave you, and name the ingredient that contains it. If a label is unreadable or an ingredient could contain an allergen you cannot confirm, write CHECK instead of guessing.',
    },
    {
      title: 'Check it against the official allergen list',
      body: 'Open the official page for your country (links below) and make sure the columns match it exactly: the UK has 14 allergens, the US has 9 major allergens, and Canada has its own priority allergens list. Then check every CHECK cell yourself against the product label or by asking your supplier.',
    },
    {
      title: 'Put the chart in a sheet and print it',
      body: 'Paste the table into Google Sheets. Print one copy for the kitchen and one for front of house. Add the date at the top.',
    },
    {
      title: 'Update it whenever a recipe or supplier changes',
      body: 'A new brand of mayonnaise can add an allergen. Make it a rule: any recipe or supplier change means the chart is updated and reprinted the same day.',
    },
  ],
  checks: [
    'You are legally responsible for allergen information, not the assistant. Check every cell yourself against recipes, labels and the official list for your country.',
    'Assistants can miss allergens hidden in bought-in products. Read the labels; when in doubt, ask the supplier.',
    'Train staff to say "let me check" and use the chart, not to guess.',
  ],
  sources: [
    {
      title: 'Food Standards Agency: Allergen guidance for food businesses (UK)',
      url: 'https://www.food.gov.uk/business-guidance/allergen-guidance-for-food-businesses',
      kind: 'independent',
    },
    {
      title: 'US Food and Drug Administration: Food allergies',
      url: 'https://www.fda.gov/food/food-labeling-nutrition/food-allergies',
      kind: 'independent',
    },
    {
      title: 'Health Canada: Common food allergens',
      url: 'https://www.canada.ca/en/health-canada/services/food-allergies-intolerances/food-allergies.html',
      kind: 'independent',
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
