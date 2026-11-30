import type { Guide } from '../schema.ts';

export default {
  slug: 'write-a-job-ad-and-interview-questions',
  title: 'Write a clear job ad and fair interview questions',
  summary:
    'A good job ad brings the right people and fewer wrong ones. An AI assistant turns your notes into a clear ad, a short list of screening questions, and interview questions that stay within equal-treatment law.',
  area: 'hiring-people',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'Notes on the job: the main tasks, the hours, the pay, where it is, and what "good" looks like after three months',
    'A free AI assistant, such as ChatGPT, Claude or Gemini',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan is enough.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan is enough.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Free plan is enough.',
    },
  ],
  steps: [
    {
      title: 'Write rough notes about the job',
      body: 'Do not worry about wording. Write the five to eight things this person will do most, the hours and days, the pay you will offer (use the wage range on your hiring plan), and what would make you say "great hire" after three months.',
    },
    {
      title: 'Ask for the ad',
      body: 'Open your assistant and paste the prompt with your notes.',
      example:
        'Write a job ad for a [job title] at [your business name], a [what you do] in [your town]. Notes: [paste your notes]. Pay: [pay and how often]. Hours: [hours]. Make it plain and friendly, under 250 words, with: a two-line intro about us, what you will do (bullets), what we are looking for (separate "must have" from "nice to have", keep must-haves to four or fewer), pay and hours, and how to apply. Use inclusive, neutral language. Do not mention age, gender, family status, religion, nationality, health or any protected trait, and do not ask for a photo.',
    },
    {
      title: 'Cut the wish list',
      body: 'Read the "must have" list. If someone missing one of them could still do the job well after a week of training, move it to "nice to have". Long must-have lists put off good people.',
    },
    {
      title: 'Add two or three screening questions',
      body: 'Ask the assistant: "Write three short screening questions applicants can answer in one or two sentences that show whether they can do the main tasks." For example, for a café: "Tell us about a time you served a long queue on your own."',
    },
    {
      title: 'Get fair interview questions',
      body: 'Ask for interview questions about the job only.',
      example:
        'Write eight interview questions for this [job title] role, each about the skills and situations in the ad. Include two that ask for a real example from past work. For each question, list what a strong answer would include. Avoid any question about age, marital or family status, pregnancy, children, health or disability, religion, nationality or origin, or anything else protected by equality law.',
    },
    {
      title: 'Score everyone the same way',
      body: 'Ask every candidate the same questions, and score each answer from one to five against the strong-answer notes. Write the scores down straight after each interview. It makes your choice fairer and easier.',
    },
    {
      title: 'Post the ad',
      body: 'Post it where your kind of worker looks: Indeed or LinkedIn job posts (both have free options), local Facebook groups, your own social pages and a sign in the window. Put the pay in the ad; in some places it is required, and it always gets more applicants.',
    },
  ],
  checks: [
    "Check the ad and questions against equality law before you use them: the Canadian Human Rights Act and your province's human rights code, the US EEOC rules, and the UK Equality Act (see the Acas guide).",
    'Assistants can slip in biased words such as "young and energetic" or "native speaker". Remove them.',
    "Do not paste applicants' CVs with names, addresses or contact details into an AI assistant. Remove personal details first, and make the hiring decision yourself.",
  ],
  sources: [
    {
      title: 'Acas: How employers should recruit (UK)',
      url: 'https://www.acas.org.uk/recruitment',
      kind: 'independent',
    },
    {
      title: 'US EEOC: Prohibited employment policies and practices',
      url: 'https://www.eeoc.gov/prohibited-employment-policiespractices',
      kind: 'independent',
    },
    {
      title: 'Canadian Human Rights Commission',
      url: 'https://www.chrc-ccdp.gc.ca/',
      kind: 'independent',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 10,
} satisfies Guide;
