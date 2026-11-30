import type { Guide } from '../schema.ts';

export default {
  slug: 'learn-a-new-business-skill',
  title: 'Learn a new business skill with a patient AI tutor',
  summary:
    'Bookkeeping basics, pricing, marketing, managing people: you can now learn any of these at your own pace from an AI tutor that explains, quizzes you and uses examples from your own business.',
  area: 'learning',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'a-few-days',
  skill: 'none',
  youNeed: [
    'Twenty minutes a day for a week or two',
    'A free AI assistant, such as ChatGPT (with study mode), Claude or Gemini',
  ],
  tools: [
    {
      name: 'ChatGPT study mode',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free. Study mode asks you questions and checks your understanding instead of only giving answers.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan. Ask it to teach step by step and quiz you.',
    },
    {
      name: 'Grow with Google',
      url: 'https://grow.google/',
      kind: 'app',
      note: 'Free short courses on digital marketing and online tools, made by Google.',
    },
  ],
  steps: [
    {
      title: 'Pick one skill and a real goal',
      body: 'Choose one thing, tied to something you need to do: "understand my profit and loss statement before I meet my accountant", "set my prices properly", or "run a small Facebook ad".',
    },
    {
      title: 'Ask for a short course plan',
      body: 'In ChatGPT, open the tools menu and choose Study and learn (study mode), or just start a chat in any assistant, and paste this.',
      example:
        'Be my tutor. I run [your business name], a [what you do], and I want to learn [skill] so that I can [goal]. I know [what you already know]. Make me a plan of ten short daily lessons of about fifteen minutes each. Use examples from a business like mine. Each lesson: explain one idea simply, show an example, then give me two questions to check I understood. Start with lesson one, and wait for my answers before moving on.',
    },
    {
      title: 'Do one lesson a day',
      body: 'Come back to the same chat each day and say "Next lesson". Answer the questions honestly; getting them wrong is how you learn.',
    },
    {
      title: 'Use your own numbers',
      body: 'Where it helps, use your real situation, such as "Here is my pricing for three products, explain my margin". Leave out anything private you do not need.',
    },
    {
      title: 'Check against a trusted source',
      body: "For money, tax and legal topics, compare what you learned with an official or trusted source (your tax office's small business pages, your bank's guides, or a course like Grow with Google). Ask your accountant about anything that affects your tax.",
    },
    {
      title: 'Finish with a one-page summary',
      body: 'At the end, ask: "Make me a one-page cheat sheet of what I learned, with the three things I should do in my business this month." Print it.',
    },
  ],
  checks: [
    'AI tutors can be confidently wrong, especially on tax and law, which differ by country and region. Check important facts against official sources.',
    'Learning is not the same as advice. Ask a professional before big money decisions.',
    'Do not share bank logins, tax IDs or staff details in a learning chat.',
  ],
  sources: [
    {
      title: 'OpenAI Help: Using study mode in ChatGPT',
      url: 'https://help.openai.com/en/articles/11780217-chatgpt-study-mode-faq',
      kind: 'vendor',
    },
    {
      title: 'Grow with Google: free courses',
      url: 'https://grow.google/',
      kind: 'independent',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 30,
} satisfies Guide;
