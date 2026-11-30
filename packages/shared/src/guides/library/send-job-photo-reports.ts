import type { Guide } from '../schema.ts';

export default {
  slug: 'send-job-photo-reports',
  title: 'Send customers a before-and-after photo report for every job',
  summary:
    'A short report with before, during and after photos builds trust, wins referrals and protects you in a dispute. Take photos as you work, and an AI assistant writes the report text from your notes in minutes.',
  area: 'customers',
  sectors: ['trades'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A phone camera and a habit of taking before, during and after photos',
    'Google Docs (free) for a report template',
    'A free AI assistant; or a paid job-photo app if you do many jobs a week',
  ],
  tools: [
    {
      name: 'Google Docs',
      url: 'https://docs.google.com/',
      kind: 'built-in',
      note: 'Free. One template, copied for each job, sent as a PDF.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Writes the report from your notes and photos.',
    },
    {
      name: 'CompanyCam',
      url: 'https://companycam.com/',
      kind: 'app',
      note: 'Paid job-photo app with built-in reports, popular with contractors; free trial, no free plan.',
    },
  ],
  steps: [
    {
      title: 'Make the template once',
      body: 'In Google Docs, make a one-page template: your logo and contact details, customer and address, date, "Work done", "Photos" (before, during, after), "Notes and aftercare", and "Warranty".',
    },
    {
      title: 'Photograph as you work',
      body: 'Take the same shots on every job from the same spot: before you start, anything hidden that will be covered (pipes, wiring, insulation), and after you finish. Hidden-work photos are the most valuable later.',
    },
    {
      title: 'Let the assistant write the report',
      body: 'Upload a few photos and paste this with your notes.',
      example:
        'Write a short job report for a customer from [your business name]. Job: [what you did, at which address area, dates]. Notes: [anything found, parts used, advice]. Write: a two-sentence summary, a bullet list of work completed, anything the customer should keep an eye on, and simple aftercare advice. Friendly and plain. Do not add work, parts or guarantees that are not in my notes.',
    },
    {
      title: 'Build and send the report',
      body: 'Copy your template, paste the text, insert the photos, and download it as a PDF (File, then Download). Send it by email with your invoice.',
    },
    {
      title: 'Ask for a review in the same message',
      body: 'Customers are happiest right after seeing the report. Add your Google review link (see the guide on follow-ups and reviews).',
    },
    {
      title: 'Keep a copy',
      body: 'Save every report and the original photos in a folder per job. They help with warranty calls, disputes and future work for the same customer.',
    },
  ],
  checks: [
    'Check every line of the report against what you actually did; it is a record you may need later.',
    "Ask before photographing people, pets or personal items in a customer's home, and keep those out of the report.",
    "Store photos securely; they show the inside of people's homes.",
  ],
  sources: [
    {
      title: 'CompanyCam',
      url: 'https://companycam.com/',
      kind: 'vendor',
    },
    {
      title: 'CompanyCam user reviews on Capterra',
      url: 'https://www.capterra.com/p/171143/CompanyCam/reviews/',
      kind: 'reviews',
    },
    {
      title: 'ChatGPT user reviews on G2',
      url: 'https://www.g2.com/products/chatgpt/reviews',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 3,
} satisfies Guide;
