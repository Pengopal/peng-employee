import type { Guide } from '../schema.ts';

export default {
  slug: 'draft-letters-and-agreements-to-check',
  title: 'Draft business letters and simple agreements, then have them checked',
  summary:
    'Complaint replies, supplier letters, simple terms of service and price-change notices take hours to write well. An AI assistant gives you a solid first draft in minutes. For anything binding, you then pay a professional to check a draft instead of writing from scratch.',
  area: 'paperwork',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'The facts: who, what, dates, amounts, and what you want to happen',
    'A free AI assistant, such as Claude, ChatGPT or Gemini',
    'For contracts: a lawyer, paralegal or adviser to check the draft',
  ],
  tools: [
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan. Good at clear, careful writing.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Microsoft Copilot',
      url: 'https://copilot.microsoft.com/',
      kind: 'assistant',
      note: 'Free. Inside Word on Microsoft 365 plans that include it.',
    },
  ],
  steps: [
    {
      title: 'Say what the document must do',
      body: 'Write one sentence: who it is for, and what you want them to do or agree to. For example: "Tell our regular customers that prices rise next month, and keep them."',
    },
    {
      title: 'Ask for a first draft',
      body: 'Paste this, with your facts.',
      example:
        'Draft a [letter / email / simple agreement / notice] from [your business name], a [what you do] in [province, state or UK nation], to [who]. Purpose: [your one sentence]. Facts: [all the facts, dates and amounts]. Tone: [friendly / firm / formal]. Keep it short and in plain English. Mark anything you are unsure about, or that depends on local law, with [CHECK]. Do not invent facts, laws or amounts.',
    },
    {
      title: 'Ask what is missing',
      body: 'Ask: "What important points or risks does this draft not cover, for a small business in [place]?" Add the ones that apply.',
    },
    {
      title: 'Clean up every [CHECK]',
      body: 'Go through each [CHECK] mark. Fill in the fact, or note it as a question for your adviser.',
    },
    {
      title: 'Know when a professional must check it',
      body: 'Letters and notices: read it twice and send. Anything that creates a legal obligation (contracts, terms and conditions, employment terms, leases, debt letters): have a lawyer, paralegal or adviser review the draft before you use it.',
      tip: 'Many lawyers offer a fixed fee to review a short document. Ask for it when you book.',
    },
    {
      title: 'Save good versions as templates',
      body: 'Once a letter is checked and works, save it in a "Templates" folder so next time you only change the details.',
    },
  ],
  checks: [
    'An AI draft is not legal advice, and laws differ by province, state and UK nation. Have anything binding checked by a qualified professional.',
    'Assistants can invent laws, clauses or case names that do not exist. Never rely on a legal reference you have not checked.',
    "Do not paste other people's personal details or confidential deals into the chat. Use placeholders like [customer] instead.",
  ],
  sources: [
    {
      title: 'Claude Help Center: What are projects? (keep your business facts in one place)',
      url: 'https://support.anthropic.com/en/articles/9517075-what-are-projects',
      kind: 'vendor',
    },
    {
      title: 'Acas: Employment contracts (UK)',
      url: 'https://www.acas.org.uk/employment-contracts',
      kind: 'independent',
    },
    {
      title: 'Claude user reviews on G2',
      url: 'https://www.g2.com/products/claude-ai/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 26,
} satisfies Guide;
