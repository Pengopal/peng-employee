import { describe, expect, it } from 'vite-plus/test';
import { COUNTRIES, PRUID_TO_PROVINCE } from './countries.ts';
import {
  IndustryMatchRequestSchema,
  PlaceSchema,
  PlanRequestSchema,
  PlanSchema,
  type PlanRole,
} from './schemas.ts';

const ranked = {
  country: 'CA',
  description: 'A family bakery with a small cafe',
  placeId: 'ca-1209034',
  teamSize: '2-5',
  industryCode: '311811',
  mode: 'ranked',
  turnstileToken: 'token',
} as const;

const role: PlanRole = {
  code: '63202',
  title: 'Bakers',
  whatTheyDo: 'Bakers prepare bread and pastries.',
  tier: 'first',
  reason: 'You bake every morning.',
  suggestedHours: 'full',
  wage: null,
};

const plan = {
  id: 'V1StGXR8_Z5jdHi6B-myT',
  createdAt: '2026-11-29T00:00:00.000Z',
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
  roles: [role],
  dataVersion: 'CA:jobbank-2025',
};

describe('IndustryMatchRequestSchema', () => {
  it('accepts a normal description and trims it', () => {
    const r = IndustryMatchRequestSchema.parse({
      country: 'CA',
      description: '  a family bakery  ',
    });
    expect(r.description).toBe('a family bakery');
  });
  it('rejects descriptions under 10 characters', () => {
    expect(IndustryMatchRequestSchema.safeParse({ country: 'CA', description: 'hi' }).success).toBe(
      false,
    );
  });
  it('rejects descriptions over 600 characters', () => {
    const description = 'a'.repeat(601);
    expect(IndustryMatchRequestSchema.safeParse({ country: 'CA', description }).success).toBe(
      false,
    );
  });
  it('rejects unknown fields', () => {
    const body = { country: 'CA', description: 'a family bakery', admin: true };
    expect(IndustryMatchRequestSchema.safeParse(body).success).toBe(false);
  });
  it('rejects an unsupported country', () => {
    const body = { country: 'FR', description: 'a family bakery' };
    expect(IndustryMatchRequestSchema.safeParse(body).success).toBe(false);
  });
});

describe('PlanRequestSchema', () => {
  it('accepts a ranked request without a budget', () => {
    expect(PlanRequestSchema.safeParse(ranked).success).toBe(true);
  });
  it('requires a budget in budget mode', () => {
    expect(PlanRequestSchema.safeParse({ ...ranked, mode: 'budget' }).success).toBe(false);
  });
  it('rejects a budget in ranked mode', () => {
    const body = { ...ranked, budget: { amount: 5000, period: 'month' } };
    expect(PlanRequestSchema.safeParse(body).success).toBe(false);
  });
  it('accepts budget mode with a positive budget', () => {
    const body = { ...ranked, mode: 'budget', budget: { amount: 5000, period: 'month' } };
    expect(PlanRequestSchema.safeParse(body).success).toBe(true);
  });
  it('rejects a zero or negative budget', () => {
    const body = { ...ranked, mode: 'budget', budget: { amount: 0, period: 'month' } };
    expect(PlanRequestSchema.safeParse(body).success).toBe(false);
  });
  it('rejects an industry code that is not 6 digits', () => {
    expect(PlanRequestSchema.safeParse({ ...ranked, industryCode: '31181' }).success).toBe(false);
  });
  it('rejects unknown fields', () => {
    expect(PlanRequestSchema.safeParse({ ...ranked, isAdmin: true }).success).toBe(false);
  });
});

describe('PlanSchema', () => {
  it('a plan saved before guides existed still parses, with no guides', () => {
    const parsed = PlanSchema.parse(plan);
    expect(parsed.guides).toEqual([]);
  });

  it('a plan holds at most 5 guides', () => {
    const guides = Array.from({ length: 6 }, (_, i) => ({ slug: `g${i}`, why: null }));
    expect(PlanSchema.safeParse({ ...plan, guides }).success).toBe(false);
    expect(PlanSchema.safeParse({ ...plan, guides: guides.slice(0, 5) }).success).toBe(true);
  });

  it('accepts a valid plan', () => {
    expect(PlanSchema.safeParse(plan).success).toBe(true);
  });
  it('caps roles at 8', () => {
    expect(PlanSchema.safeParse({ ...plan, roles: Array(9).fill(role) }).success).toBe(false);
  });
});

describe('PlaceSchema', () => {
  it('allows a place without an area (UK)', () => {
    const place = {
      id: 'gb-leeds',
      country: 'GB',
      name: 'Leeds',
      regionCode: 'E12000003',
      regionName: 'Yorkshire and The Humber',
      areaCode: null,
      areaName: null,
    };
    expect(PlaceSchema.safeParse(place).success).toBe(true);
  });
});

describe('countries', () => {
  it('US full-time is 40 hours, CA and GB 37.5', () => {
    expect(COUNTRIES.US.fullTimeHours).toBe(40);
    expect(COUNTRIES.CA.fullTimeHours).toBe(37.5);
    expect(COUNTRIES.GB.fullTimeHours).toBe(37.5);
  });
  it('maps PRUID 24 to Quebec', () => {
    expect(PRUID_TO_PROVINCE[24]).toBe('QC');
  });
  it('has every province and territory, 50 states + DC, and 12 UK regions', () => {
    expect(Object.keys(COUNTRIES.CA.regions)).toHaveLength(13);
    expect(Object.keys(COUNTRIES.US.regions)).toHaveLength(51);
    expect(Object.keys(COUNTRIES.GB.regions)).toHaveLength(12);
  });
});
