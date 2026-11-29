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

/** A ranked United States plan for a taco truck in Austin, with metro-area wages. */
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
      wage: usWage(14, 18.1, 23.1, 'Austin-Round Rock-San Marcos, TX'),
    },
    {
      code: '35-3023',
      title: 'Fast Food and Counter Workers',
      whatTheyDo: 'Take orders and serve food and drinks at a counter or window.',
      tier: 'next',
      reason: 'Someone at the window lets you stay at the grill during the lunch rush.',
      suggestedHours: 'part',
      wage: usWage(11.5, 14.2, 17.4, 'Austin-Round Rock-San Marcos, TX'),
    },
  ],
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
  ],
  dataVersion: 'GB:ashe-2026p',
};
