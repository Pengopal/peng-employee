import type { PlanRole } from '@peng/shared';

/**
 * The role card on the landing page. The wages are the real published Job Bank figures for bakers (NOC 63202) in
 * the Halifax economic region, 2024-2025, as loaded from `CA:jobbank-2026`; the cost is worked out live by the
 * same code as a real plan. Update them with the data (docs/guides/refreshing-data.md).
 */
export const SAMPLE = {
  country: 'CA',
  regionCode: 'NS',
  dataVersion: 'CA:jobbank-2026',
  role: {
    code: '63202',
    title: 'Bakers',
    whatTheyDo: 'Bakers prepare bread, rolls, muffins, pies and pastries.',
    tier: 'first',
    reason: 'You bake every morning on site, so a baker frees you to run the business.',
    suggestedHours: 'full',
    wage: {
      low: 17,
      median: 17,
      high: 25.7,
      average: 18.79,
      isAnnual: false,
      geoLevel: 'area',
      geoName: 'Halifax',
      source: 'Job Bank (Labour Force Survey)',
      refPeriod: '2024-2025',
      comment: null,
    },
  } satisfies PlanRole,
} as const;
