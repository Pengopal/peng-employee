import type { Guide } from '../schema.ts';

export default {
  slug: 'plan-your-daily-route',
  title: "Plan the day's jobs into the shortest sensible route",
  summary:
    "Criss-crossing town between jobs wastes fuel and hours. An AI assistant groups the week's jobs by area and suggests an order, and Google Maps plans the route with up to ten stops, free.",
  area: 'scheduling',
  sectors: ['trades'],
  countries: ['CA', 'US', 'GB'],
  cost: 'free',
  effort: 'under-an-hour',
  skill: 'none',
  youNeed: [
    "The week's jobs: town or area, how long each takes, and any fixed times customers asked for",
    'Google Maps on your phone',
    'A free AI assistant',
  ],
  tools: [
    {
      name: 'Google Maps',
      url: 'https://www.google.com/maps',
      kind: 'built-in',
      note: 'Free. Routes with several stops; you set the order yourself.',
    },
    {
      name: 'ChatGPT',
      url: 'https://chatgpt.com/',
      kind: 'assistant',
      note: 'Free plan. Groups jobs by area and day.',
    },
  ],
  steps: [
    {
      title: "List the week's jobs",
      body: 'Write each job as one line: area or postcode district (not the full address), job length, and any fixed time. For example: "Northside, 2 hours, must be morning".',
    },
    {
      title: 'Ask for a weekly plan',
      body: 'Paste the list and this prompt.',
      example:
        "I am a [your trade] based in [your area]. Here are this week's jobs with area, length and fixed times. Group them into days so each day stays in one or two neighbouring areas, respects the fixed times, and fits [8] working hours including about [30] minutes travel between areas. Show each day in a sensible visiting order. Tell me which jobs you could not fit.",
    },
    {
      title: 'Check it against what you know',
      body: 'You know the roads, the school-run traffic and the customers. Move anything that does not make sense, then confirm times with customers.',
    },
    {
      title: 'Build the route in Google Maps',
      body: 'On the morning, open Google Maps, enter the first job as the destination, tap Directions, then the three-dot menu and Add stop. Add each job in order (up to ten stops in total) and drag stops to reorder them. Google Maps keeps your order; it does not optimise it for you.',
    },
    {
      title: 'Share your arrival time',
      body: 'Start navigation and use Share trip progress, or send a quick text: "On my way, about 20 minutes." Customers like knowing when to expect you.',
    },
    {
      title: 'Look at a route app if you outgrow this',
      body: 'If you regularly have more than ten stops a day or several vans, a paid route-planning or job-management app that optimises the order may pay for itself. Try free trials and read reviews before you commit.',
    },
  ],
  checks: [
    "Do not paste customers' full names, phone numbers or addresses into the assistant; use areas only.",
    'Never type into the phone while driving; set the route before you set off.',
    'Leave slack in the day: jobs overrun.',
  ],
  sources: [
    {
      title: 'Google Maps Help: Get directions and show routes',
      url: 'https://support.google.com/maps/answer/144339',
      kind: 'vendor',
    },
    {
      title: 'Google Maps user reviews on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.maps',
      kind: 'reviews',
    },
  ],
  checkedOn: '2026-11-30',
  priority: 2,
} satisfies Guide;
