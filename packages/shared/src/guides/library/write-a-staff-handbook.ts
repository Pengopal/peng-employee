import type { Guide } from '../schema.ts';

export default {
  slug: 'write-a-staff-handbook',
  title: 'Write a short staff handbook before your first hire',
  summary:
    'A first employee needs to know hours, pay days, breaks, time off, dress, safety and who to tell when something goes wrong. An AI assistant drafts a short handbook from your answers; you check it against your local employment rules.',
  area: 'hiring-people',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'Your answers on how things work: hours, pay days, breaks, time off, sick days, uniform, phones, safety, how to raise a problem',
    'A free AI assistant, such as Claude, ChatGPT or Gemini',
    'Your local employment standards (links below)',
  ],
  tools: [
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan. Handles long documents well.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
    {
      name: 'Google Docs',
      url: 'https://docs.google.com/',
      kind: 'built-in',
      note: 'Free. Keep the handbook here so you can update it and share a link.',
    },
  ],
  steps: [
    {
      title: 'Let the assistant ask the questions',
      body: 'Start a new chat and paste this. Answer each question in your own words.',
      example:
        'Help me write a short staff handbook for [your business name], a [what you do] in [province, state or UK nation] with [number] staff. Ask me questions one at a time about: hours and rotas, pay days, breaks, holidays and time off, sickness, uniform and appearance, phones at work, health and safety, cash handling, customer service, social media, and how staff raise a problem. Then wait for my answers.',
    },
    {
      title: 'Ask for the draft',
      body: 'After the questions, ask: "Write the handbook in plain English, grade 8 level, with short sections and bullet points, under ten pages. Mark with [CHECK LAW] anything where the law in my area sets a minimum." Copy it into Google Docs.',
    },
    {
      title: 'Check every [CHECK LAW] against the official rules',
      body: 'Breaks, holidays, sick pay, overtime and notice periods have legal minimums that differ by province, state and UK nation. Look each one up on your official employment standards site (links below) and fix the text. Your handbook can give more than the law, never less.',
    },
    {
      title: 'Separate the contract from the handbook',
      body: "Pay, job title, hours and notice usually belong in each person's written employment terms or contract, not only the handbook. In the UK, staff must get a written statement of their terms from day one. Ask an adviser if you are unsure.",
    },
    {
      title: 'Add your AI and safety rules',
      body: 'Add your one-page AI use rules (see the guide on safe AI rules) and your health and safety basics, such as first aid, fire exits and reporting accidents.',
    },
    {
      title: 'Share it and get a signature',
      body: 'Give each new person the handbook on their first day, walk through it, and ask them to sign or reply to say they have read it. Review it once a year.',
    },
  ],
  checks: [
    'Employment law is local. Check every rule against your official employment standards before you use the handbook, or have an HR adviser review it.',
    'Assistants may state legal minimums that are wrong or out of date for your area. Never trust a number about pay, hours or holidays without checking the official source.',
    'Keep staff personal details out of the chat.',
  ],
  sources: [
    {
      title: 'Government of Canada: Federal labour standards (and links to provincial standards)',
      url: 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards.html',
      kind: 'independent',
    },
    {
      title: 'US Department of Labor: Wage and Hour Division',
      url: 'https://www.dol.gov/agencies/whd',
      kind: 'independent',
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
  priority: 15,
} satisfies Guide;
