import type { Guide } from '../schema.ts';

export default {
  slug: 'draft-customer-email-replies',
  title: 'Answer customer emails faster with saved replies and AI drafts',
  summary:
    'Most customer emails ask the same few questions. Save a ready answer for each one, and let an AI assistant draft the unusual ones, so you check and send instead of writing from scratch.',
  area: 'customers',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'Your business email in Gmail or Outlook',
    'A computer for the first setup (Gmail templates can only be set up on a computer)',
    'A list of the five or six questions customers ask most',
  ],
  tools: [
    {
      name: 'Gmail',
      url: 'https://mail.google.com/',
      kind: 'built-in',
      note: 'Templates are free. "Help me write" needs a Google Workspace or Google AI plan.',
    },
    {
      name: 'Microsoft Outlook',
      url: 'https://outlook.com/',
      kind: 'built-in',
      note: 'Has saved replies (called My Templates). Copilot drafting needs a Microsoft 365 plan that includes it.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan is enough to draft replies you paste into any email app.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan is enough to draft replies you paste into any email app.',
    },
  ],
  steps: [
    {
      title: 'Write down the questions you answer every week',
      body: 'Look through your last month of email. Write down the five or six questions that keep coming back, such as opening hours, prices, delivery areas, booking changes or refunds.',
    },
    {
      title: 'Ask an assistant to write one answer for each',
      body: 'Open ChatGPT or Claude, start a new chat and paste the prompt below with your own details. A "prompt" is the message you type to the assistant.',
      example:
        "I run [your business name], a [what you do] in [your town]. Write short, friendly email replies I can save and reuse for these customer questions: [paste your list of questions]. Here are the facts to use: [hours, policies, delivery areas, how to book]. Use plain words, two to four sentences each, and leave [Name] where the customer's name goes. Do not make up any policy I did not give you.",
    },
    {
      title: 'Turn on templates in Gmail',
      body: 'In Gmail on a computer, select Settings (the gear), then See all settings. Open the Advanced tab. Next to Templates, select Enable, then Save Changes at the bottom.',
      tip: 'In Outlook, open a new email and look for My Templates in the message menu (in some versions it is under Apps). Add each answer there instead.',
    },
    {
      title: 'Save each answer as a template',
      body: 'In Gmail, select Compose and paste one answer. Select More options (the three dots at the bottom), then Templates, then Save draft as template, then Save as new template. Name it after the question, for example "Opening hours". Repeat for each answer.',
    },
    {
      title: 'Use a template when the question comes in',
      body: "Open the customer's email and select Reply. Select More options, then Templates, and pick the answer under Insert template. Change [Name] to their name, check it, and send.",
    },
    {
      title: 'Get a draft for the unusual emails',
      body: 'For an email that does not fit a template, copy the customer\'s question (not their contact details) into your assistant chat and ask for a reply using your facts. If your plan includes it, Gmail\'s "Help me write" button or Copilot in Outlook can do the same inside the email.',
      example:
        'A customer asked this: [paste the question]. Draft a short, polite reply from [your business name] using only these facts: [the facts]. If you do not know something, write [CHECK] instead of guessing.',
    },
    {
      title: 'Update templates when things change',
      body: 'When your hours, prices or policies change, open each template, fix it, and save it over the old one (More options, Templates, then choose the template under Save draft as template).',
    },
  ],
  checks: [
    'Read every draft before you send it. Assistants can invent policies or details. Search the draft for [CHECK] before sending.',
    "Never paste card numbers, passwords or a customer's address or phone number into an AI assistant.",
    'Gmail templates only work on a computer, not in the Gmail phone app.',
  ],
  sources: [
    {
      title: 'Gmail Help: Create a template in Gmail',
      url: 'https://support.google.com/mail/answer/14864208',
      kind: 'vendor',
    },
    {
      title: 'Gmail Help: Write emails with Gemini in Gmail ("Help me write")',
      url: 'https://support.google.com/mail/answer/13955415',
      kind: 'vendor',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 12,
} satisfies Guide;
