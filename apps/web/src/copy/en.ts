/**
 * Every string the app shows. Plain language at about a grade 8 reading level (AGENTS.md rule 8).
 * Per-country lines are allowed here (AGENTS.md rule 6).
 */
export const en = {
  app: {
    /** Placeholder name until the product is named. */
    name: 'PengEmployee',
    namePrefix: 'Peng',
    nameSuffix: 'Employee',
    tagline: 'Hiring plans for small business owners',
    skipToContent: 'Skip to content',
    startOver: 'Start over',
  },
  units: {
    perHour: '/hr',
    perYear: '/yr',
  },
  footer: {
    sources: {
      CA: 'Canadian wages: Job Bank, Government of Canada, under the Open Government Licence – Canada.',
      US: 'US wages: Bureau of Labor Statistics, in the public domain.',
      GB: 'UK wages: Office for National Statistics, under the Open Government Licence v3.0.',
    },
    privacy: 'No account needed. Plans hold no names or emails and are deleted after 12 months.',
    notAdvice: 'Costs are estimates, not tax or legal advice.',
    owner: '© 2026 Pengopal Technologies',
  },
  intake: {
    title: 'Who should you hire first?',
    lead: 'Tell us about your business. We will show who to hire, what they earn near you and what they really cost. Wages come from government data.',
    stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
    progressLabel: 'Your progress',
    step1: {
      title: 'About your business',
      country: 'Country',
      description: 'What does your business do?',
      descriptionHint: 'One to three sentences. What you make, sell or do, and for whom.',
      examplesLabel: 'Try an example:',
      place: 'Where is it?',
      placeHint: 'Start typing your city or town.',
      placeSearching: 'Searching…',
      placeNone: 'No towns match. Try a nearby larger town.',
      teamSize: 'How many people work there now, including you?',
      needsMoreDetail:
        'We need a little more to go on. Say what your business makes, sells or does, and for whom.',
      continue: 'Continue',
      checking: 'Checking…',
    },
    step2: {
      title: 'Your industry',
      basedOn: 'Based on what you wrote:',
      soundsLike: 'Sounds like',
      yes: "Yes, that's right",
      chosen: 'Chosen',
      notQuite: (n: number) => `Not quite? See ${n} other close ${n === 1 ? 'match' : 'matches'}`,
      pick: 'Pick this one',
      details: 'Details',
      industryCode: 'Industry code',
      edit: 'Change my answers',
    },
    step3: {
      title: 'What do you want to know?',
      lockedHint: 'Opens after you confirm your industry.',
      modeLabel: 'Kind of plan',
      ranked: 'What should I hire first?',
      rankedHint: 'A ranked plan of up to 8 roles.',
      budget: 'I have a budget',
      budgetHint: 'See which hires fit it.',
      amount: 'Your budget',
      period: 'Budget period',
      perMonth: 'a month',
      perYear: 'a year',
      submit: 'Make my plan',
      robotCheck: 'Checking you are a person…',
    },
    progress: ['Finding roles…', 'Checking local wages…', 'Writing your plan…'],
    teamSizes: { '1': 'Just me', '2-5': '2 to 5', '6+': '6 or more' },
    examples: {
      CA: [
        'A bakery and café. We bake bread every morning and sell coffee and lunch.',
        'A small plumbing company. We fix leaks and install water heaters in homes.',
        'A family dental clinic with two dentists and a front desk.',
      ],
      US: [
        'A taco truck. We sell tacos and burritos at lunch and on weekends.',
        'A landscaping company that mows lawns and plants gardens for homeowners.',
        'An online shop selling handmade candles and soaps.',
      ],
      GB: [
        'A hair salon. We cut, colour and style hair for adults and children.',
        'A small building firm that fits kitchens and bathrooms.',
        'A café serving breakfast, lunch and homemade cakes.',
      ],
    },
  },
  plan: {
    title: 'Your hiring plan',
    loading: 'Loading your plan…',
  },
  errors: {
    network: 'We could not reach the server. Check your connection and try again.',
    tooMany: 'Too many plans in a short time. Please try again in a few minutes.',
    notPerson: 'We could not confirm you are a person. Please try again.',
    notFound: 'We could not find that plan. It may have been deleted after 12 months.',
    generic: 'Something went wrong. Please try again.',
    tryAgain: 'Try again',
    robotMissing:
      'The person check could not load. Turn off any blocker for this page and reload it.',
    reference: 'Reference',
  },
} as const;
