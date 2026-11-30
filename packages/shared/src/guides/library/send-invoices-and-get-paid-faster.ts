import type { Guide } from '../schema.ts';

export default {
  slug: 'send-invoices-and-get-paid-faster',
  title: 'Send professional invoices and get paid online faster',
  summary:
    'Stop writing invoices by hand and chasing payments. A free invoicing tool sends a clean invoice with a Pay button, reminds late payers for you, and records who has paid.',
  area: 'money',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'Your business name, address and logo',
    'A bank account for payouts',
    'For tax: your sales tax, GST/HST or VAT number if you are registered',
  ],
  tools: [
    {
      name: 'Square Invoices',
      url: 'https://squareup.com/ca/en/invoices',
      kind: 'app',
      note: 'Free plan in Canada, the US and the UK. You pay a fee only when a customer pays by card or online.',
    },
    {
      name: 'Wave',
      url: 'https://www.waveapps.com/invoicing',
      kind: 'app',
      note: 'Free invoicing for Canada and the US only. Card payments have a fee.',
    },
    {
      name: 'QuickBooks Online',
      url: 'https://quickbooks.intuit.com/',
      kind: 'app',
      note: 'Paid. Worth it if you or your accountant already use it for the books.',
    },
    {
      name: 'Xero',
      url: 'https://www.xero.com/',
      kind: 'app',
      note: 'Paid. Popular with UK accountants; invoices and bookkeeping in one place.',
    },
  ],
  steps: [
    {
      title: 'Pick one tool and stick with it',
      body: 'If your accountant already uses QuickBooks or Xero, ask them to set you up there. If not, start with Square Invoices (all three countries) or Wave (Canada and the US), both free to send invoices.',
    },
    {
      title: 'Set up your business details once',
      body: 'Sign up and fill in your business name, address, logo, and tax number if you have one. Connect the bank account where you want money paid out. In Square, invoice settings are under the Invoices section of the Square Dashboard.',
    },
    {
      title: 'Add the things you sell',
      body: 'Add your usual services or products with a short description and your price, so each invoice is a few clicks. Turn on sales tax, GST/HST or VAT for items where you charge it.',
    },
    {
      title: 'Create and send your first invoice',
      body: 'In Square, go to Invoices and choose Create invoice. Pick or add the customer, add items, set the due date, tick the payment methods you accept (card, bank transfer and others), and choose how to send it (email, text message, or a link). Preview it, then send.',
      tip: 'For regular customers, choose a recurring invoice so it goes out every month by itself.',
    },
    {
      title: 'Turn on automatic reminders',
      body: 'Set reminders before and after the due date, so the tool nudges late payers and you do not have to. In Square, reminders work for invoices sent by email, not by text message.',
    },
    {
      title: 'Write a polite reminder for the hard cases',
      body: 'For a customer who is very late, ask an AI assistant to write a firm but friendly note you can send yourself.',
      example:
        'Write a short, polite but firm payment reminder from [your business name] to a customer whose invoice [invoice number] for [what the work was] was due on [date]. Keep it friendly, remind them how to pay using the link in the invoice, and ask them to reply if there is a problem. No threats.',
    },
    {
      title: 'Check who owes you each Friday',
      body: 'Open the invoices list and filter by Unpaid or Overdue. Follow up on anything older than two weeks. Give your accountant access or export the list at year end.',
    },
  ],
  checks: [
    'Check your tax settings with your accountant before you send the first invoice. Wrong tax on invoices is a pain to fix.',
    "Card and online payments carry a fee per payment in every tool. Compare the fee on the tool's pricing page before choosing.",
    "Never put a customer's full card number in an email or an AI chat. Let them pay through the invoice link.",
  ],
  sources: [
    {
      title: 'Square Support: Create and send invoices',
      url: 'https://squareup.com/help/us/en/article/8387-create-and-send-invoices',
      kind: 'vendor',
    },
    {
      title: 'Square (UK): Invoices pricing and plans',
      url: 'https://squareup.com/help/gb/en/article/7650-compare-invoices-free-and-invoices-plus',
      kind: 'vendor',
    },
    {
      title: 'Square Invoices user reviews on Capterra',
      url: 'https://www.capterra.com/p/255193/Square-Invoices/reviews/',
      kind: 'reviews',
    },
    {
      title: 'Wave, Xero and QuickBooks Online compared by users on G2',
      url: 'https://www.g2.com/compare/wave-vs-xero-vs-quickbooks-online',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 13,
} satisfies Guide;
