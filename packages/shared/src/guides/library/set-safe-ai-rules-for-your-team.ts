import type { Guide } from '../schema.ts';

export default {
  slug: 'set-safe-ai-rules-for-your-team',
  title: 'Set simple, safe rules for how your team uses AI',
  summary:
    'Your staff are probably already using AI tools on their phones. A one-page set of rules tells them what is fine, what never goes into an AI tool, and who checks the result, so customer data and your reputation stay safe.',
  area: 'operations',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A list of the AI tools you and your staff use or want to use',
    'A free AI assistant to draft the rules',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan to draft the rules. Business plans keep your chats out of model training by default.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan to draft the rules.',
    },
    {
      name: 'Microsoft Copilot',
      url: 'https://copilot.microsoft.com/',
      kind: 'assistant',
      note: 'If you use Microsoft 365 for work, signing in with the work account adds business data protection.',
    },
  ],
  steps: [
    {
      title: 'List what people use AI for',
      body: 'Ask your team, without blame, which AI tools they use and for what: writing emails, posts, translating, answering questions. You need the real picture to write useful rules.',
    },
    {
      title: "Check each tool's data setting",
      body: "In each assistant's settings, look for the option about using your chats to improve or train the model (in ChatGPT it is under Settings, Data controls). Turn it off for work use. Prefer work accounts on business plans, which usually do not train on your data.",
    },
    {
      title: 'Draft the rules with an assistant',
      body: 'Paste this prompt and adjust the result.',
      example:
        'Write a one-page, plain-English AI use policy for a small [what you do] business with [number] staff in [country]. Sections: tools we allow ([list]); what you may use AI for ([list]); what you must never put into an AI tool (customer names with contact details, card or bank numbers, passwords, health information, staff records, anything a customer told us in confidence); a person always checks AI writing before it goes to a customer or online; never use AI-made images of our products as if they were real photos; who to ask when unsure ([name]). Use short bullet points, grade 8 reading level.',
    },
    {
      title: 'Make the "never" list very clear',
      body: 'Put the "never paste" list at the top in bold. That is the rule that protects you most. Give one real example from your business for each item.',
    },
    {
      title: 'Share it and talk it through',
      body: 'Print it, pin it up, and go through it at a team meeting in ten minutes. Ask everyone to sign or reply to say they read it. Add it to your staff handbook.',
    },
    {
      title: 'Review it every six months',
      body: 'AI tools change fast. Put a reminder in your calendar to check the tools list and settings twice a year.',
    },
  ],
  checks: [
    'A policy does not replace your legal duties under privacy law (PIPEDA and provincial laws in Canada, state laws in the US, UK GDPR). For anything about personal data, check the official guidance or ask an adviser.',
    "Free and paid plans treat your data differently. Read each tool's data and privacy page, not only its marketing page.",
    "Remember that anything posted or sent is your business's responsibility, whoever or whatever wrote it.",
  ],
  sources: [
    {
      title:
        'Canadian Centre for Cyber Security: Generative artificial intelligence (ITSAP.00.041)',
      url: 'https://www.cyber.gc.ca/en/guidance/generative-artificial-intelligence-ai-itsap00041',
      kind: 'independent',
    },
    {
      title: 'Government of Canada: Toolkit for small and medium-sized enterprises deploying AI',
      url: 'https://ised-isde.canada.ca/site/ised/en/node/674',
      kind: 'independent',
    },
    {
      title: 'UK National Cyber Security Centre: Small organisations guide to cyber security',
      url: 'https://www.ncsc.gov.uk/collection/small-business-guide',
      kind: 'independent',
    },
    {
      title: 'ChatGPT user reviews on G2 (privacy and accuracy comments)',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 5,
} satisfies Guide;
