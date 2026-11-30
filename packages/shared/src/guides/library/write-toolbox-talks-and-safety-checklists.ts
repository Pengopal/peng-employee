import type { Guide } from '../schema.ts';

export default {
  slug: 'write-toolbox-talks-and-safety-checklists',
  title: 'Write short toolbox talks and site safety checklists',
  summary:
    'A five-minute safety talk at the start of a job, and a checklist for the risky tasks, prevent most accidents. An AI assistant drafts them for your trade and site; you check them against your local health and safety guidance.',
  area: 'operations',
  sectors: ['trades'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    'A list of the risky tasks in your work: ladders, roofs, power tools, electricity, dust, chemicals, lifting',
    'Your local health and safety guidance (links below)',
    'A free AI assistant and somewhere to print or share the sheets',
  ],
  tools: [
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan.',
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
      note: 'Free. Keep a folder of talks and checklists.',
    },
  ],
  steps: [
    {
      title: 'List your top risks',
      body: 'Write down the five tasks where someone in your trade is most likely to get hurt. Your insurer and trade association often publish these.',
    },
    {
      title: 'Ask for a toolbox talk',
      body: 'Do one topic at a time.',
      example:
        "Write a five-minute toolbox talk for a small [your trade] crew in [province, state or UK nation] about [topic, for example working at height on ladders]. Include: why it matters in one or two sentences, the five most important do's and don'ts, a short true-to-life example of what can go wrong, and three questions to ask the crew. Plain words. Do not quote specific laws or numbers; I will check those against official guidance.",
    },
    {
      title: 'Ask for a task checklist',
      body: 'Ask: "Turn this into a one-page pre-task checklist with tick boxes, to complete before starting the task." Keep it to what can be checked in two minutes.',
    },
    {
      title: 'Check against official guidance',
      body: 'Read the official guidance for your country and topic (HSE in the UK, CCOHS and your provincial body in Canada, NIOSH and OSHA in the US). Fix anything that differs and add anything missing. Official guidance always wins.',
    },
    {
      title: 'Run the talk and record it',
      body: 'Give the talk at the start of the job, ask the questions, and have everyone sign the sheet with the date. Keep the signed sheets.',
    },
    {
      title: 'Build a yearly rota of topics',
      body: 'Ask the assistant for a list of 26 topics for your trade, one every two weeks, and add them to your calendar.',
    },
  ],
  checks: [
    'Safety law differs by country, province and state. Check every talk and checklist against official guidance; the assistant can be wrong.',
    'A checklist does not replace training, the right equipment, or a proper risk assessment where the law requires one.',
    'Update a checklist after every near miss or accident.',
  ],
  sources: [
    {
      title: 'Health and Safety Executive: Construction (UK)',
      url: 'https://www.hse.gov.uk/construction/',
      kind: 'independent',
    },
    {
      title: 'Canadian Centre for Occupational Health and Safety',
      url: 'https://www.ccohs.ca/',
      kind: 'independent',
    },
    {
      title: 'NIOSH: Construction safety and health (US)',
      url: 'https://www.cdc.gov/niosh/construction/',
      kind: 'independent',
    },
    {
      title: 'Claude user reviews on G2',
      url: 'https://www.g2.com/products/claude-ai/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 4,
} satisfies Guide;
