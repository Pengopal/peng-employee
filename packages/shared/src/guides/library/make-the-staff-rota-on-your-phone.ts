import type { Guide } from '../schema.ts';

export default {
  slug: 'make-the-staff-rota-on-your-phone',
  title: 'Build the staff schedule in an app instead of on paper',
  summary:
    'Make the weekly schedule once, copy it forward, and let staff see their shifts, swap them and clock in on their phones. Free plans cover a small team.',
  area: 'scheduling',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'an-afternoon',
  skill: 'none',
  youNeed: [
    "Your staff list with each person's email or mobile number (with their agreement)",
    'Your opening hours and how many people you need at each time',
    "Each person's availability and any days they cannot work",
  ],
  tools: [
    {
      name: 'Connecteam',
      url: 'https://connecteam.com/small-business-plan/',
      kind: 'app',
      note: 'Free Small Business plan for up to ten users, in Canada, the US and the UK. Free plan allows one schedule.',
    },
    {
      name: 'Homebase',
      url: 'https://www.joinhomebase.com/free-employee-scheduling',
      kind: 'app',
      note: 'Free Basic plan for one location in Canada and the US. Team messaging is on paid plans.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan, to draft a first schedule from your rules before you enter it.',
    },
  ],
  steps: [
    {
      title: 'Write down your rules',
      body: "List how many people you need for each part of the day, who can open or close, who is trained on what, and each person's availability and preferred hours.",
    },
    {
      title: 'Ask an assistant for a first draft',
      body: 'Paste your rules into ChatGPT. Use first names only. It gives you a starting point to adjust.',
      example:
        "Make a weekly staff schedule as a table (days across, people down) for [your business type] open [your hours]. I need [how many people at which times]. Staff and availability: [first names, available days and hours, max hours per week]. Rules: [for example, at least one person who can close each night; nobody works more than five days]. Show any shift you could not fill. Then list each person's total hours.",
    },
    {
      title: 'Sign up and add your team',
      body: 'Sign up for Connecteam (all three countries) or Homebase (Canada and the US). Add your location and opening hours, then add each team member with their name and email or phone. They get an invite to download the app.',
    },
    {
      title: 'Enter the first week',
      body: 'Open the schedule (in Connecteam, the Job scheduling section; in Homebase, Schedule). Add shifts by tapping a day and person, using your draft. Add a note to any shift that needs one, such as "deliveries at 8".',
    },
    {
      title: 'Publish and let staff confirm',
      body: 'When the week looks right, publish it. Staff get a notification and see their shifts in the app. Ask everyone to check theirs and reply if there is a problem.',
    },
    {
      title: 'Copy it forward',
      body: 'For the next week, copy the previous week and change only what is different. Turn on shift swap requests so staff can offer shifts to each other, with your approval.',
    },
    {
      title: 'Use the time clock (optional)',
      body: 'Both apps can let staff clock in and out on their phones. At the end of each pay period, export the timesheet for payroll and check it against the schedule.',
    },
  ],
  checks: [
    'Check the schedule against your local rules on breaks, rest between shifts, minimum hours and young workers. Apps and assistants do not know your local employment law.',
    'Free plans are limited (one schedule, one location, ten users) and reviewers say some features you expect are paid. Check the plan page before your team relies on it.',
    "Ask staff before adding their phone numbers, and use the app's own messages rather than personal ones where you can.",
  ],
  sources: [
    {
      title: 'Connecteam: free Small Business plan',
      url: 'https://connecteam.com/small-business-plan/',
      kind: 'vendor',
    },
    {
      title: 'Homebase: free employee scheduling',
      url: 'https://www.joinhomebase.com/free-employee-scheduling',
      kind: 'vendor',
    },
    {
      title: 'Connecteam user reviews on Capterra',
      url: 'https://www.capterra.com/p/153140/Connecteam/',
      kind: 'reviews',
    },
    {
      title: 'Homebase user reviews on Capterra Canada',
      url: 'https://www.capterra.ca/reviews/153076/homebase',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 16,
} satisfies Guide;
