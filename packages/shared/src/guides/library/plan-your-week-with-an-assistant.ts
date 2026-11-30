import type { Guide } from '../schema.ts';

export default {
  slug: 'plan-your-week-with-an-assistant',
  title: 'Plan your week in fifteen minutes with an AI assistant',
  summary:
    'Owners juggle everything at once. Every Monday, dump your to-do list into an AI assistant and get back a realistic week plan: what matters most, what can wait, and what to hand to someone else.',
  area: 'scheduling',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'Your to-do list, however messy (notes app, paper, emails you need to answer)',
    'Your calendar for the week',
    'A free AI assistant, such as ChatGPT, Claude, Gemini or Copilot',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Projects keep your weekly plans together.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan. Good at turning messy lists into clear plans.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Free plan. Can read your Google Calendar if you connect it.',
    },
    {
      name: 'Microsoft Copilot',
      url: 'https://copilot.microsoft.com/',
      kind: 'assistant',
      note: 'Free. Works with Outlook calendars on Microsoft 365 plans that include it.',
    },
  ],
  steps: [
    {
      title: 'Empty your head onto one page',
      body: 'Write every task you can think of, in any order: calls to return, orders to place, bills, staff issues, ideas. Do not sort it yet.',
    },
    {
      title: 'Tell the assistant about your business once',
      body: 'Start a new chat (or a Project in ChatGPT) called "Weekly plan" and paste this first.',
      example:
        'I run [your business name], a [what you do] with [number] staff. My goals this month are [one to three goals, such as more weekday customers, hire a part-timer, sort the books]. Each Monday I will give you my task list and my fixed appointments. Help me plan a realistic week: I have about [hours] hours a week for work outside serving customers.',
    },
    {
      title: "Paste this week's list and appointments",
      body: 'Paste your list and your fixed appointments for the week, then ask for the plan.',
      example:
        'Here are my tasks: [paste list]. Fixed appointments: [paste]. Sort the tasks into: must do this week, should do, can wait, and could hand to someone else (say to whom: staff, accountant, or a tool). Put the must-dos into a day-by-day plan with no more than three important tasks a day. Flag anything with a deadline I might miss.',
    },
    {
      title: 'Push back where it is unrealistic',
      body: 'If a day is too full, say so: "Tuesday is a delivery day, I only have one hour". Ask it to move things. You know your business; it only knows what you tell it.',
    },
    {
      title: 'Put the plan where you will see it',
      body: "Copy the three tasks for each day into your calendar as short blocks, or into your phone's notes. Tick them off as you go.",
    },
    {
      title: 'Review on Friday',
      body: 'On Friday, paste what got done and what did not. Ask: "What should I change about how I plan next week?" Over a few weeks the plans get more realistic.',
    },
  ],
  checks: [
    'The assistant only knows what you tell it, and can be overconfident. Treat the plan as a suggestion, not orders.',
    'Use first names or roles, not personal details, when you mention staff or customers.',
    'Do not paste passwords, bank details or private staff matters (health, discipline) into the chat.',
  ],
  sources: [
    {
      title: 'OpenAI Help: Projects in ChatGPT',
      url: 'https://help.openai.com/en/articles/10169521-projects-in-chatgpt',
      kind: 'vendor',
    },
    {
      title: 'Claude user reviews on G2',
      url: 'https://www.g2.com/products/claude-ai/reviews',
      kind: 'reviews',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 21,
} satisfies Guide;
