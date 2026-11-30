import type { Guide } from '../schema.ts';

export default {
  slug: 'take-bookings-online',
  title: 'Let customers book appointments online, day or night',
  summary:
    'Stop the back-and-forth of phone calls and messages. A free booking page shows your open times, lets customers pick one, and sends them a reminder, while the booking lands straight in your calendar.',
  area: 'scheduling',
  sectors: ['all'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free-plan',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    'A computer for the setup (Google Calendar booking pages can only be created on a computer)',
    'Your services, how long each takes, and the hours you take bookings',
    'A Google account, or a free account with Calendly or Square Appointments',
  ],
  tools: [
    {
      name: 'Google Calendar appointment schedules',
      url: 'https://support.google.com/calendar/answer/10729749',
      kind: 'built-in',
      note: 'One booking page is free with a personal Google account or Workspace Business Starter. More features on paid plans.',
    },
    {
      name: 'Calendly',
      url: 'https://calendly.com/',
      kind: 'app',
      note: 'Free plan for one type of appointment. Very well reviewed.',
    },
    {
      name: 'Square Appointments',
      url: 'https://squareup.com/ca/en/appointments',
      kind: 'app',
      note: 'Free plan for a single staff member, with card payments and deposits. Good for salons, studios and clinics.',
    },
    {
      name: 'Microsoft Bookings',
      url: 'https://www.microsoft.com/microsoft-365/business/scheduling-and-booking-app',
      kind: 'built-in',
      note: 'Included with Microsoft 365 business plans. Use it if your business already runs on Microsoft 365.',
    },
  ],
  steps: [
    {
      title: 'Choose one tool',
      body: 'Already on Google? Use Google Calendar. Already on Microsoft 365? Use Bookings. Want deposits or card payments with the booking? Use Square Appointments. Otherwise, Calendly is the simplest.',
    },
    {
      title: 'Write your service list',
      body: 'For each service, write a short name, how long it takes, any buffer time you need after it, and anything the customer must know (what to bring, where to park). An assistant can tidy the wording.',
      example:
        'Rewrite these service descriptions for my online booking page so they are short, clear and friendly, one or two sentences each, for [your business name] in [your town]: [paste your list]. Keep the durations exactly as I wrote them.',
    },
    {
      title: 'Create the booking page (Google Calendar)',
      body: 'On a computer, open Google Calendar. Select Create, then Appointment schedule. Give it a title (the service name), set the length, and set your available hours. Under booking settings, set buffer time, the maximum bookings per day, and how far ahead people can book. Select Save.',
      tip: 'By default people cannot book less than four hours ahead, so today may look full when you test it. Change the minimum notice in the settings if you want.',
    },
    {
      title: 'Or create it in Calendly or Square',
      body: 'In Calendly, sign up, connect your calendar, and edit the event type it creates: name, length and available hours. In Square Appointments, add your services and your hours under the Appointments settings, then turn on your online booking site.',
    },
    {
      title: 'Ask for what you need on the form',
      body: 'Add one or two questions to the booking form, such as the address for a home visit or what the customer needs. Keep it short: every extra question means fewer bookings.',
    },
    {
      title: 'Turn on reminders',
      body: 'Switch on email reminders the day before (Google Calendar and Calendly do this on free plans; Square Appointments can also text). Reminders cut no-shows.',
    },
    {
      title: 'Share the link everywhere',
      body: 'Copy your booking link. Add it to your Google Business Profile (as the booking or appointment link), your website, your Instagram bio, your email signature and your voicemail message.',
    },
    {
      title: 'Test it as a customer',
      body: 'Open the link on your phone in a private window and book a fake appointment. Check the confirmation email and that it appears in your calendar. Then cancel it.',
    },
  ],
  checks: [
    'Keep your calendar up to date. If you book things outside the tool, add them to the calendar so the page does not offer those times.',
    'Free plans limit the number of appointment types or staff. Reviewers say the extras (reminders by text, payments, several staff) usually need a paid plan.',
    'Ask only for the details you need. Do not ask for health details or ID on a booking form.',
  ],
  sources: [
    {
      title: 'Google Calendar Help: Create an appointment schedule',
      url: 'https://support.google.com/calendar/answer/10729749',
      kind: 'vendor',
    },
    {
      title: 'Google Calendar Help: Learn about appointment schedules',
      url: 'https://support.google.com/calendar/answer/11608416',
      kind: 'vendor',
    },
    {
      title: 'Calendly Help Center',
      url: 'https://help.calendly.com/hc/en-us',
      kind: 'vendor',
    },
    {
      title: 'Calendly user reviews on Capterra',
      url: 'https://www.capterra.com/p/148036/Calendly/reviews/',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 12,
} satisfies Guide;
