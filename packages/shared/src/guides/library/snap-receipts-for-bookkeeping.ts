import type { Guide } from '../schema.ts';

export default {
  slug: 'snap-receipts-for-bookkeeping',
  title: 'Snap every receipt with your phone so tax time is easy',
  summary:
    'Lost receipts cost you tax deductions. Photograph each receipt the day you get it, and let your accounting app (or a simple folder and an AI assistant) read the date, shop and amount for you.',
  area: 'money',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A smartphone',
    'Either an accounting app (QuickBooks Online or Xero) or a free Google account for Google Drive',
  ],
  tools: [
    {
      name: 'QuickBooks Online',
      url: 'https://quickbooks.intuit.com/',
      kind: 'app',
      note: 'Paid. The mobile app has Receipt snap: it reads the receipt and suggests a match.',
    },
    {
      name: 'Hubdoc (with Xero)',
      url: 'https://www.hubdoc.com/',
      kind: 'app',
      note: "Included with Xero's main plans. Reads receipts and sends them to Xero.",
    },
    {
      name: 'Google Drive',
      url: 'https://drive.google.com/',
      kind: 'built-in',
      note: 'Free option. The Android app can scan receipts into a folder; on iPhone, take a photo and upload it.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Can read receipt photos into a table for the free option.',
    },
  ],
  steps: [
    {
      title: 'Choose your route',
      body: 'If you use QuickBooks or Xero, use their receipt capture: it saves the most time. If you do not have accounting software yet, use the free Google Drive route below and give the folder to your accountant.',
    },
    {
      title: 'QuickBooks: use Receipt snap',
      body: 'Install the QuickBooks Accounting app and sign in. Open the Menu, choose Receipt snap, then Receipt camera, and photograph the receipt flat and in good light. QuickBooks reads it and creates a transaction for you to review. Later, on a computer, check it and confirm the category.',
    },
    {
      title: 'Xero: use Hubdoc',
      body: 'Install the Hubdoc app and connect it to your Xero account (your Xero plan usually includes it). Photograph each receipt in the app. Hubdoc reads the supplier, date and amount and sends it to Xero for you to match.',
      tip: 'Hubdoc and QuickBooks both give you an email address to forward e-receipts to. Set it up so online purchase receipts go straight in.',
    },
    {
      title: 'Free route: one folder per month',
      body: 'In Google Drive, create a folder called "Receipts", then a folder for each month. On Android, tap the plus button and choose Scan, and save into the month\'s folder. On iPhone, take a clear photo and upload it to the folder from the Drive app.',
    },
    {
      title: 'Free route: turn photos into a list each month',
      body: "At the end of the month, upload that month's receipt photos to ChatGPT (a few at a time) with the prompt below. Paste the table into a spreadsheet for your accountant.",
      example:
        'Read these receipt photos and make a table with these columns: date, shop or supplier, what was bought (short), total, tax amount shown, and payment method if shown. One row per receipt. If you cannot read a value clearly, write UNCLEAR instead of guessing. Do not add anything that is not on the receipt.',
    },
    {
      title: 'Check the totals against your bank',
      body: 'Compare the list with your bank or card statement for the month. Fix any UNCLEAR rows from the photo, and add a note for anything missing.',
    },
    {
      title: 'Make it a daily habit',
      body: 'Snap the receipt before you leave the shop or at the end of each day. Keep paper receipts in an envelope per month until you are sure the photos are clear and your accountant has them.',
    },
  ],
  checks: [
    'Check the amounts the app or assistant reads. Faded receipts are often misread, and reviewers of every receipt app mention it.',
    'Ask your accountant whether photos are enough to keep, or whether you must keep paper too, in your country.',
    'Cover or crop out any full card numbers before uploading a receipt photo to an AI assistant.',
  ],
  sources: [
    {
      title: 'QuickBooks UK: How to snap and upload receipts',
      url: 'https://quickbooks.intuit.com/uk/get-started-tutorials/how-to-snap-receipts',
      kind: 'vendor',
    },
    {
      title: 'Google Drive Help: Scan documents with Google Drive',
      url: 'https://support.google.com/drive/answer/3145835',
      kind: 'vendor',
    },
    {
      title: 'Hubdoc user reviews on Capterra',
      url: 'https://www.capterra.com/p/165724/Hubdoc/',
      kind: 'reviews',
    },
    {
      title: 'QuickBooks Online user reviews on Capterra',
      url: 'https://www.capterra.com/p/190778/QuickBooks-Online/reviews/',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 15,
} satisfies Guide;
