import type { Guide } from '../schema.ts';

export default {
  slug: 'write-checklists-and-how-to-guides',
  title: 'Turn what is in your head into checklists your team can follow',
  summary:
    'Opening, closing, cleaning, cashing up, taking an order: if only you know how, everything waits for you. Talk through each task once, and an AI assistant turns it into a clear checklist anyone can follow.',
  area: 'operations',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'A list of the jobs you repeat every day or week',
    'Your phone, to dictate or record yourself explaining a task',
    'A free AI assistant, such as ChatGPT, Claude or Gemini',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. You can talk to it using the voice button on the phone app.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Google Docs',
      url: 'https://docs.google.com/',
      kind: 'built-in',
      note: 'Free. Keep all checklists in one shared folder.',
    },
  ],
  steps: [
    {
      title: 'List your repeat jobs',
      body: 'Write the jobs that happen every day or week and that someone else could do with clear instructions: opening up, closing down, cleaning, cashing up, receiving deliveries, handling a refund.',
    },
    {
      title: 'Talk through one job',
      body: "Open the ChatGPT app and tap the microphone (or use your phone's keyboard microphone in any assistant). Explain the job as you would to a new starter, while you do it if you can. Do not worry about order or repeats.",
    },
    {
      title: 'Ask for a checklist',
      body: 'Then type or say this.',
      example:
        'Turn what I just explained into a checklist for a new staff member at [your business name]. Use numbered steps in the right order, each starting with a verb, one action per step. Put safety and food-safety or cash-handling steps in bold. Add a short "What good looks like" line at the end. Do not add steps I did not mention; instead, list any gaps you noticed as questions.',
    },
    {
      title: 'Answer the gaps',
      body: 'Read the questions it lists (for example "Where is the spare key kept?") and add the answers. These gaps are usually what new staff get wrong.',
    },
    {
      title: 'Test it with someone else',
      body: 'Ask a team member to do the job using only the checklist while you watch and say nothing. Every time they hesitate, fix that step.',
    },
    {
      title: 'Store and display it',
      body: 'Keep every checklist in one shared Google Docs folder. Print the daily ones and put them where the job is done (by the till, on the back door, in the van).',
    },
  ],
  checks: [
    "Check safety, food hygiene and cash steps against your local rules and your insurer's requirements. The assistant does not know them.",
    'Keep the checklists short. If a list is longer than a page, split it into two jobs.',
    'Do not include alarm codes, safe combinations or passwords in a checklist or an AI chat.',
  ],
  sources: [
    {
      title: 'OpenAI Help Center: ChatGPT Voice',
      url: 'https://help.openai.com/en/articles/8400625-voice-mode-faq',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 14,
} satisfies Guide;
