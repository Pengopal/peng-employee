import type { Guide } from '../schema.ts';

export default {
  slug: 'understand-official-letters-and-forms',
  title: 'Understand official letters, forms and fine print in plain English',
  summary:
    "A letter from the tax office, a supplier's terms or an insurance policy can take an hour to decode. An AI assistant explains it in plain words, lists what you must do and by when, and drafts your questions, so you know what to ask your accountant or adviser.",
  area: 'paperwork',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'The letter or document as a PDF, a photo, or copied text',
    'A free AI assistant that accepts files, such as Claude, ChatGPT or Gemini',
  ],
  tools: [
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan accepts PDFs and photos.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan accepts PDFs and photos, with daily limits.',
    },
    {
      name: 'Gemini',
      url: 'https://gemini.google.com/',
      kind: 'assistant',
      note: 'Free plan accepts PDFs and photos.',
    },
  ],
  steps: [
    {
      title: 'First, check the letter is real',
      body: 'Scammers copy tax office letters and emails. Do not click links or call numbers in a message you were not expecting. Check it using the official scam pages for the CRA (Canada), IRS (US) or HMRC (UK), and contact them through their official website.',
    },
    {
      title: 'Cover private numbers',
      body: 'Before uploading, cover or crop out your tax ID, account numbers, bank details and signatures. The assistant does not need them to explain the letter.',
    },
    {
      title: 'Upload and ask for a plain explanation',
      body: 'Attach the document with the paperclip or plus button and paste this.',
      example:
        'Explain this document to me in plain English, as if to a busy small business owner. Tell me: (1) who it is from and what it is about in two sentences, (2) exactly what I must do, (3) every deadline or date in it, (4) any amount I must pay or that is in dispute, quoting the document, (5) what happens if I do nothing. If something is unclear or depends on facts you do not have, say so instead of guessing.',
    },
    {
      title: 'Ask follow-up questions',
      body: 'Ask about anything you do not understand: "What does \'notice of reassessment\' mean?" or "Which clause lets them raise the price?". Ask it to quote the exact sentence each answer comes from.',
    },
    {
      title: 'Draft your questions for the expert',
      body: 'Ask: "Write five questions I should ask my accountant (or lawyer, or insurer) about this, in order of importance." Take these to your adviser: the meeting will be shorter and cheaper.',
    },
    {
      title: 'Put deadlines in your calendar',
      body: 'Add every deadline to your calendar with a reminder a week before. Keep the original document in a folder for that year.',
    },
  ],
  checks: [
    'The assistant explains; it does not give legal, tax or financial advice. For anything with money or legal effect, check with a qualified professional before acting.',
    'Assistants sometimes misread dates or amounts. Check every date and amount against the document itself.',
    "Never upload documents with full ID numbers, bank details or other people's personal information. Cover them first.",
  ],
  sources: [
    {
      title: 'Canada Revenue Agency: Scams and fraud',
      url: 'https://www.canada.ca/en/revenue-agency/corporate/scams-fraud.html',
      kind: 'independent',
    },
    {
      title: 'IRS: Recognize tax scams and fraud',
      url: 'https://www.irs.gov/newsroom/tax-scams-consumer-alerts',
      kind: 'independent',
    },
    {
      title: 'HMRC: Report suspicious emails, texts and phone calls',
      url: 'https://www.gov.uk/government/organisations/hm-revenue-customs/contact/reporting-fraudulent-emails',
      kind: 'independent',
    },
    {
      title: 'Claude Help Center: Upload files to Claude',
      url: 'https://support.anthropic.com/en/articles/8241126-uploading-files-to-claude',
      kind: 'vendor',
    },
    {
      title: 'Claude user reviews on G2',
      url: 'https://www.g2.com/products/claude-ai/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 24,
} satisfies Guide;
