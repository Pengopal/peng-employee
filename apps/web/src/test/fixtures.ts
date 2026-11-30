import type { IndustryMatchResponse, Place, Plan } from '@peng/shared';

export const halifax: Place = {
  id: 'ca-1209034',
  country: 'CA',
  name: 'Halifax',
  regionCode: 'NS',
  regionName: 'Nova Scotia',
  areaCode: '1250',
  areaName: 'Halifax',
};

export const bakeryMatch: IndustryMatchResponse = {
  needsMoreDetail: false,
  top: {
    code: '311811',
    title: 'Retail bakeries',
    plainSentence: 'Shops that bake bread and pastries and sell them on site.',
  },
  alternatives: [
    {
      code: '722512',
      title: 'Limited-service eating places',
      plainSentence: 'Cafés and counters where people order and pay before eating.',
    },
    {
      code: '445291',
      title: 'Baked goods stores',
      plainSentence: 'Shops that sell baked goods made somewhere else.',
    },
  ],
};

const wage = (low: number, median: number, high: number) => ({
  low,
  median,
  high,
  average: null,
  isAnnual: false,
  geoLevel: 'area' as const,
  geoName: 'Halifax',
  source: 'Job Bank wages (LFS)',
  refPeriod: '2024-2025',
  comment: null,
});

/** A ranked Canadian plan with the real Halifax Job Bank wages. */
export const caPlan: Plan = {
  id: 'p_ca123456',
  createdAt: '2026-11-29T12:00:00.000Z',
  country: 'CA',
  mode: 'ranked',
  budget: null,
  teamSize: '2-5',
  industry: { code: '311811', title: 'Retail bakeries' },
  location: {
    placeName: 'Halifax',
    regionCode: 'NS',
    regionName: 'Nova Scotia',
    areaName: 'Halifax',
  },
  degraded: false,
  roles: [
    {
      code: '63202',
      title: 'Bakers',
      whatTheyDo: 'Bakers prepare bread, rolls, muffins, pies and pastries.',
      tier: 'first',
      reason: 'You bake every morning on site, so a baker frees you to run the business.',
      suggestedHours: 'full',
      wage: wage(17, 17, 25.7),
    },
    {
      code: '65201',
      title: 'Food counter attendants',
      whatTheyDo: 'They take orders and serve food at the counter.',
      tier: 'next',
      reason: 'Someone at the counter lets the bakers keep baking during the morning rush.',
      suggestedHours: 'part',
      wage: wage(17, 17, 20.03),
    },
    {
      code: '63200',
      title: 'Cooks',
      whatTheyDo: 'Cooks prepare and cook meals.',
      tier: 'next',
      reason: 'A cook adds lunch items without taking bakers off bread.',
      suggestedHours: 'full',
      wage: wage(17, 17.5, 22),
    },
    {
      code: '62020',
      title: 'Food service supervisors',
      whatTheyDo: 'They run shifts and train staff.',
      tier: 'grow',
      reason: 'A supervisor can run shifts when you are away.',
      suggestedHours: 'full',
      wage: null,
    },
  ],
  guides: [
    {
      slug: 'take-orders-on-whatsapp-business',
      why: 'Customers can order bread for pickup by message while you bake.',
    },
    {
      slug: 'write-menu-descriptions-and-allergen-notes',
      why: 'A clear allergen chart helps staff answer questions at the counter.',
    },
    { slug: 'reply-to-google-reviews', why: null },
  ],
  dataVersion: 'ca-jobbank-2025',
};

const usWage = (low: number, median: number, high: number, geoName: string) => ({
  low,
  median,
  high,
  average: null,
  isAnnual: false,
  geoLevel: 'area' as const,
  geoName,
  source: 'BLS OEWS',
  refPeriod: 'May 2025',
  comment: null,
});

/** A ranked United States plan for a taco truck in Austin, with the real OEWS May 2025 metro-area wages. */
export const usPlan: Plan = {
  id: 'p_us123456',
  createdAt: '2026-11-29T12:00:00.000Z',
  country: 'US',
  mode: 'ranked',
  budget: null,
  teamSize: '1',
  industry: { code: '722330', title: 'Mobile food services' },
  location: {
    placeName: 'Austin',
    regionCode: 'TX',
    regionName: 'Texas',
    areaName: 'Austin-Round Rock-San Marcos, TX',
  },
  degraded: false,
  roles: [
    {
      code: '35-2014',
      title: 'Cooks, Restaurant',
      whatTheyDo: 'Prepare, season, and cook dishes such as soups, meats and vegetables.',
      tier: 'first',
      reason: 'A second cook keeps orders moving while you take payments at the window.',
      suggestedHours: 'full',
      wage: usWage(13.24, 17.7, 21.39, 'Austin-Round Rock-San Marcos, TX'),
    },
    {
      code: '35-3023',
      title: 'Fast Food and Counter Workers',
      whatTheyDo: 'Take orders and serve food and drinks at a counter or window.',
      tier: 'next',
      reason: 'Someone at the window lets you stay at the grill during the lunch rush.',
      suggestedHours: 'part',
      wage: usWage(10.81, 14.09, 17.73, 'Austin-Round Rock-San Marcos, TX'),
    },
  ],
  guides: [],
  dataVersion: 'US:oews-2025',
};

/** A ranked UK plan for a hair salon in Leeds, with region-level wages (ASHE has no smaller areas). */
export const gbPlan: Plan = {
  id: 'p_gb123456',
  createdAt: '2026-11-29T12:00:00.000Z',
  country: 'GB',
  mode: 'ranked',
  budget: null,
  teamSize: '2-5',
  industry: { code: '812111', title: 'Barber shops' },
  location: {
    placeName: 'Leeds',
    regionCode: 'E12000003',
    regionName: 'Yorkshire and The Humber',
    areaName: null,
  },
  degraded: false,
  roles: [
    {
      code: '6221',
      title: 'Hairdressers and barbers',
      whatTheyDo: 'Hairdressers and barbers wash, cut, colour and style hair.',
      tier: 'first',
      reason: 'Another stylist lets you take more bookings on your busiest days.',
      suggestedHours: 'full',
      wage: {
        low: null,
        median: 12.71,
        high: null,
        average: 13,
        isAnnual: false,
        geoLevel: 'region',
        geoName: 'Yorkshire and The Humber',
        source: 'ONS ASHE',
        refPeriod: '2026 (provisional)',
        comment: null,
      },
    },
    {
      code: '6222',
      title: 'Beauticians and related occupations',
      whatTheyDo: 'Beauticians give facials, manicures and other beauty treatments.',
      tier: 'next',
      reason: 'Nails and facials bring new clients in on quieter weekdays.',
      suggestedHours: 'part',
      wage: gbRegionWage(12.72, 12.97),
    },
    {
      code: '4216',
      title: 'Receptionists',
      whatTheyDo: 'Receptionists greet clients, answer the phone and keep the booking diary.',
      tier: 'grow',
      reason: 'Someone on the desk keeps bookings flowing while every stylist is busy.',
      suggestedHours: 'part',
      wage: gbRegionWage(13.15, 13.93),
    },
  ],
  guides: [],
  dataVersion: 'GB:ashe-2026p',
};

function gbRegionWage(median: number, average: number) {
  return {
    low: null,
    median,
    high: null,
    average,
    isAnnual: false,
    geoLevel: 'region' as const,
    geoName: 'Yorkshire and The Humber',
    source: 'ONS ASHE',
    refPeriod: '2026 (provisional)',
    comment: null,
  };
}

/** A US plan in budget mode: about $60,000 a year for the Austin taco truck. */
export const usBudgetPlan: Plan = {
  ...usPlan,
  id: 'p_us654321',
  mode: 'budget',
  budget: { amount: 60000, period: 'year' },
  roles: [
    ...usPlan.roles,
    {
      code: '35-1012',
      title: 'First-Line Supervisors of Food Preparation and Serving Workers',
      whatTheyDo: 'Supervise workers who prepare and serve food.',
      tier: 'grow',
      reason: 'A shift lead can run the truck on days you are buying supplies.',
      suggestedHours: 'full',
      wage: usWage(14.53, 19.55, 32.55, 'Austin-Round Rock-San Marcos, TX'),
    },
  ],
};

export const austin: Place = {
  id: 'us-4805000',
  country: 'US',
  name: 'Austin',
  regionCode: 'TX',
  regionName: 'Texas',
  areaCode: '12420',
  areaName: 'Austin-Round Rock-San Marcos, TX',
};

export const leeds: Place = {
  id: 'gb-E63000784',
  country: 'GB',
  name: 'Leeds',
  regionCode: 'E12000003',
  regionName: 'Yorkshire and The Humber',
  areaCode: null,
  areaName: null,
};
