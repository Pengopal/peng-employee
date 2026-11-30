/**
 * The API contract. The Worker validates every request with these schemas and the browser validates every
 * response, so both sides always agree on shapes.
 */
import { z } from 'zod';
import { COUNTRY_CODES } from './countries.ts';

export const CountrySchema = z.enum(COUNTRY_CODES);
export const TeamSizeSchema = z.enum(['1', '2-5', '6+']);
export const ModeSchema = z.enum(['ranked', 'budget']);
export const HoursSchema = z.enum(['full', 'part']);
export const TierSchema = z.enum(['first', 'next', 'grow']);
export const GeoLevelSchema = z.enum(['area', 'region', 'national']);

export type TeamSize = z.infer<typeof TeamSizeSchema>;
export type Mode = z.infer<typeof ModeSchema>;
export type Hours = z.infer<typeof HoursSchema>;
export type Tier = z.infer<typeof TierSchema>;
export type GeoLevel = z.infer<typeof GeoLevelSchema>;

export const MAX_ROLES = 8;
const IndustryCodeSchema = z.string().regex(/^\d{6}$/);
const DescriptionSchema = z.string().trim().min(10).max(600);

export const IndustryMatchRequestSchema = z.strictObject({
  country: CountrySchema,
  description: DescriptionSchema,
});
export type IndustryMatchRequest = z.infer<typeof IndustryMatchRequestSchema>;

export const IndustryOptionSchema = z.strictObject({
  code: IndustryCodeSchema,
  title: z.string(),
  plainSentence: z.string(),
});
export type IndustryOption = z.infer<typeof IndustryOptionSchema>;

export const IndustryMatchResponseSchema = z.strictObject({
  needsMoreDetail: z.boolean(),
  top: IndustryOptionSchema.nullable(),
  alternatives: z.array(IndustryOptionSchema).max(5),
});
export type IndustryMatchResponse = z.infer<typeof IndustryMatchResponseSchema>;

export const BudgetSchema = z.strictObject({
  amount: z.number().positive().max(100_000_000),
  period: z.enum(['month', 'year']),
});
export type Budget = z.infer<typeof BudgetSchema>;

export const PlanRequestSchema = z
  .strictObject({
    country: CountrySchema,
    description: DescriptionSchema,
    placeId: z.string().min(1).max(64),
    teamSize: TeamSizeSchema,
    industryCode: IndustryCodeSchema,
    mode: ModeSchema,
    budget: BudgetSchema.optional(),
    turnstileToken: z.string().min(1).max(2048),
  })
  .refine((r) => (r.mode === 'budget') === (r.budget !== undefined), {
    message: 'A budget is required in budget mode and not allowed otherwise',
    path: ['budget'],
  });
export type PlanRequest = z.infer<typeof PlanRequestSchema>;

const Money = z.number().nullable();

export const WageInfoSchema = z.strictObject({
  low: Money,
  median: Money,
  high: Money,
  average: Money,
  isAnnual: z.boolean(),
  geoLevel: GeoLevelSchema,
  geoName: z.string(),
  source: z.string(),
  refPeriod: z.string(),
  comment: z.string().nullable(),
});
export type WageInfo = z.infer<typeof WageInfoSchema>;

export const PlanRoleSchema = z.strictObject({
  code: z.string(),
  title: z.string(),
  whatTheyDo: z.string(),
  tier: TierSchema.nullable(),
  reason: z.string().nullable(),
  suggestedHours: HoursSchema,
  wage: WageInfoSchema.nullable(),
});
export type PlanRole = z.infer<typeof PlanRoleSchema>;

/** A guide picked for a plan. Its text is read from the library when shown, so fixes reach old plans. */
export const PlanGuideSchema = z.strictObject({ slug: z.string(), why: z.string().nullable() });
export type PlanGuide = z.infer<typeof PlanGuideSchema>;
export const MAX_GUIDES = 5;

export const PlanSchema = z.strictObject({
  id: z.string(),
  createdAt: z.iso.datetime(),
  country: CountrySchema,
  mode: ModeSchema,
  budget: BudgetSchema.nullable(),
  teamSize: TeamSizeSchema,
  industry: z.strictObject({ code: IndustryCodeSchema, title: z.string() }),
  location: z.strictObject({
    placeName: z.string(),
    regionCode: z.string(),
    regionName: z.string(),
    areaName: z.string().nullable(),
  }),
  degraded: z.boolean(),
  roles: z.array(PlanRoleSchema).max(MAX_ROLES),
  /** Missing on plans saved before guides existed. */
  guides: z.array(PlanGuideSchema).max(MAX_GUIDES).default([]),
  dataVersion: z.string(),
});
export type Plan = z.infer<typeof PlanSchema>;

export const PlaceSchema = z.strictObject({
  id: z.string(),
  country: CountrySchema,
  name: z.string(),
  regionCode: z.string(),
  regionName: z.string(),
  areaCode: z.string().nullable(),
  areaName: z.string().nullable(),
});
export type Place = z.infer<typeof PlaceSchema>;
