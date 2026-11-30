import type { Guide } from '../schema.ts';

export default {
  slug: 'write-quotes-from-job-notes',
  title: 'Turn site-visit notes into a clear, professional quote',
  summary:
    'Quotes written late at night lose jobs. Talk or type your notes on site, let an AI assistant turn them into a clear scope of work, add your own prices, and send it as an estimate the customer can accept online with free Square Invoices.',
  area: 'money',
  sectors: ['trades'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'Your site notes: what the customer wants, measurements, materials, access, photos',
    'Your own price list or rates (you set every price yourself)',
    'A free AI assistant and a free Square account (or your usual quoting tool)',
  ],
  tools: [
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Use the voice button on the phone app to dictate notes on site.',
    },
    {
      name: 'Square Invoices',
      url: 'https://squareup.com/help/us/en/article/7215',
      kind: 'app',
      note: 'Free plan sends unlimited estimates by email, text or link; some estimate features are paid.',
    },
    {
      name: 'Claude',
      url: 'https://claude.ai/',
      kind: 'assistant',
      note: 'Free plan, same job.',
    },
  ],
  steps: [
    {
      title: 'Capture notes on site',
      body: 'Before you leave the job, open the ChatGPT app, tap the microphone, and say everything: the job, rooms, measurements, materials, problems you spotted, access and timing. Take photos too.',
    },
    {
      title: 'Turn notes into a scope of work',
      body: 'Paste or dictate this after your notes.',
      example:
        'Turn my notes into a scope of work for a quote from [your business name], a [your trade] business. Write: a one-line summary of the job, a numbered list of the work included, materials we will supply, what is not included, what the customer must do (clear the room, access), and any assumptions. Plain English, no prices: I will add those. Mark anything my notes do not make clear with [CHECK].',
    },
    {
      title: 'Fill the gaps and add your prices',
      body: 'Fix every [CHECK] point; call the customer if needed. Then price each line from your own rates. Never let an assistant set prices or guess quantities for you.',
    },
    {
      title: 'Create the estimate',
      body: 'In Square Dashboard go to Invoices, then Estimates, then Create estimate (or use the Square Invoices app). Add the customer, then each line with your price, and paste the scope of work into the message or attach it. Add your terms: how long the quote is valid, deposit and payment stages.',
    },
    {
      title: 'Send it the same day',
      body: 'Send by email or text. The customer can accept it online, and you can turn it into an invoice from the Estimates tab when the job is done.',
    },
    {
      title: 'Follow up',
      body: 'Set a reminder to call or message two or three days later. Ask the assistant for a short, friendly follow-up message.',
    },
  ],
  checks: [
    'Every price and quantity is yours. Check measurements and materials yourself before you send.',
    'Be clear about what is not included; most quote disputes come from unclear scope.',
    "Follow your area's rules on written quotes, deposits and cancellation rights for work at people's homes.",
  ],
  sources: [
    {
      title: 'Square Support: Create and send invoice estimates',
      url: 'https://squareup.com/help/us/en/article/7215',
      kind: 'vendor',
    },
    {
      title: 'Square Invoices user reviews on Capterra',
      url: 'https://www.capterra.com/p/255193/Square-Invoices/reviews/',
      kind: 'reviews',
    },
    {
      title: 'OpenAI Help Center: ChatGPT Voice',
      url: 'https://help.openai.com/en/articles/8400625-voice-mode-faq',
      kind: 'vendor',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 1,
} satisfies Guide;
