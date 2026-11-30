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
  landing: {
    cta: 'Make a hiring plan',
    ctaNote: 'Free. No account. About two minutes.',
    navLabel: 'Sections',
    hero: {
      title: 'Know who to hire first, and what they will really cost.',
      lead: 'Describe your business in a sentence or two. Get a short, ordered list of the people to hire, what each one earns near you, and the full yearly cost to you as the employer.',
      countries: [
        { name: 'Canada', source: 'Job Bank wages' },
        { name: 'United States', source: 'Bureau of Labor Statistics wages' },
        { name: 'United Kingdom', source: 'Office for National Statistics wages' },
      ],
      sampleLabel: 'Example: a bakery in Halifax',
    },
    how: {
      id: 'how',
      nav: 'How it works',
      title: 'How it works',
      lead: 'Three short steps. You can change any answer before you get your plan.',
      steps: [
        {
          title: 'Tell us about your business',
          body: 'What you make, sell or do, where you are, and how many people work there now.',
        },
        {
          title: 'Check your industry',
          body: 'We suggest the closest match in plain words. Pick another if it is not quite right.',
        },
        {
          title: 'Get your plan',
          body: 'Who to hire first, next and as you grow, or which hires fit a budget you set.',
        },
      ],
    },
    cost: {
      id: 'cost',
      nav: 'The real cost',
      title: 'The real cost, not just the wage',
      lead: 'Every role shows its local pay and what you add on top as the employer.',
      items: [
        {
          title: 'Local wages',
          body: 'The low, middle and high pay for the job in your city, region or country, whichever is the closest published figure.',
        },
        {
          title: 'Employer costs added',
          body: 'Pension plans, employment insurance, payroll taxes and National Insurance, worked out for your country and region.',
        },
        {
          title: 'Full-time or part-time',
          body: 'Switch each role between full-time and part-time and the cost updates at once.',
        },
        {
          title: 'A plan you can keep',
          body: 'Every plan gets its own link. Share it, or print it or save it as a PDF.',
        },
      ],
    },
    data: {
      id: 'data',
      nav: 'Where the numbers come from',
      title: 'Where the numbers come from',
      lead: 'Every wage comes from a government survey. The AI helps put the roles in order and explains each one, but it never makes up a number.',
      headers: { country: 'Country', source: 'Wage data', area: 'Most local level' },
      rows: [
        {
          country: 'Canada',
          source: 'Job Bank, Government of Canada',
          area: 'Economic region',
        },
        {
          country: 'United States',
          source: 'Bureau of Labor Statistics',
          area: 'Metropolitan area',
        },
        {
          country: 'United Kingdom',
          source: 'Office for National Statistics',
          area: 'Region',
        },
      ],
      rule: 'Any reason from the AI that contains a number, a price or a link is removed before you see it.',
    },
    privacy: {
      id: 'privacy',
      nav: 'Your data',
      title: 'Your data stays small',
      lead: 'We only keep what the plan needs.',
      items: [
        'No account and no sign-up.',
        'We do not ask for your name or email, and plans do not store them.',
        'Plans are deleted after 12 months.',
        'Costs are estimates, not tax or legal advice.',
      ],
    },
    closing: {
      title: 'Ready to plan your next hire?',
      lead: 'It takes about two minutes, and you can change your answers at any step.',
    },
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
    tiers: { first: 'Hire first', next: 'Hire next', grow: 'As you grow' },
    why: 'Why:',
    wage: 'Local wage',
    wageRange: 'low · median · high',
    wageMedian: 'median',
    wageAverage: 'average',
    geo: (level: 'area' | 'region' | 'national', name: string) =>
      level === 'national' ? `National figures for ${name}` : `Wages for ${name}`,
    estimate: 'Estimate',
    costPerYear: (money: string) => `~${money} a year`,
    hours: 'Hours',
    full: 'Full-time',
    part: 'Part-time',
    costBasis: 'Pay at the middle wage plus the employer costs below.',
    noWage: 'No wage data published',
    noCostRules: 'Cost estimates for this country are coming soon.',
    whatTheyDo: 'What they do',
    details: 'Details',
    occupationCode: 'Occupation code',
    source: 'Source',
    refPeriod: 'Reference period',
    wageArea: 'Wage area',
    dataVersion: 'Data version',
    totalFirst: (n: number, money: string) =>
      `Total for your first ${n === 1 ? 'hire' : `${n} hires`}: ~${money} a year`,
    degraded:
      'Our AI helper is busy, so these roles are not ranked or explained yet. Wages and costs still come from government data.',
    budget: {
      fits: 'Fits your budget',
      later: 'When you have more room',
      summary: (used: string, budget: string) => `Uses about ${used} of your ${budget} a year`,
      nothingFits: (role: string, hours: string, money: string) =>
        `Your budget does not cover any of these roles yet. The lowest-cost option is ${role}, ${hours}, at about ${money} a year.`,
    },
    costs: {
      title: 'What’s included in this cost?',
      included: 'Included',
      notIncluded: 'Not included',
      taxYear: (year: number) => `Uses ${year} employer rates.`,
    },
    summary: {
      title: 'Your plan',
      firstHire: 'Your first hire costs about',
      perYear: 'a year',
    },
    share: 'Save & share link',
    copied: 'Link copied. Anyone with it can see this plan.',
    copyFailed: 'Could not copy the link. Copy it from the address bar.',
    print: 'Print or save as PDF',
    sources: 'Sources',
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
