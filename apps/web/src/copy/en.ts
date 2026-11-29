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
    lead: 'Tell us about your business. We will show who to hire, what they earn near you and what they really cost.',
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
    reference: 'Reference',
  },
} as const;
