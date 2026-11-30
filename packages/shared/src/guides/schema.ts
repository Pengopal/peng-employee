import { z } from 'zod';
import { COUNTRY_CODES } from '../countries.ts';

/** Sector groups: named sets of NAICS prefixes (see sectors.ts and spec §6). */
export const SECTOR_GROUP_IDS = [
  'food-drink',
  'retail',
  'trades',
  'professional',
  'health-care',
  'personal-services',
  'transport',
  'real-estate',
  'arts-recreation',
  'education',
  'agriculture',
  'making',
  'admin-cleaning',
] as const;
export type SectorGroup = (typeof SECTOR_GROUP_IDS)[number];

export const GUIDE_AREAS = [
  'customers',
  'money',
  'marketing',
  'paperwork',
  'scheduling',
  'operations',
  'hiring-people',
  'learning',
] as const;
export type GuideArea = (typeof GUIDE_AREAS)[number];

export const GUIDE_COSTS = ['free', 'free-plan', 'paid'] as const;
export type GuideCost = (typeof GUIDE_COSTS)[number];
export const GUIDE_EFFORTS = ['under-an-hour', 'an-afternoon', 'a-few-days'] as const;
export type GuideEffort = (typeof GUIDE_EFFORTS)[number];
export const GUIDE_SKILLS = ['none', 'some'] as const;
export type GuideSkill = (typeof GUIDE_SKILLS)[number];

const Text = z.string().trim().min(1);
const HttpsUrl = z.url({ protocol: /^https$/ });

/**
 * One step-by-step guide (spec §5). Guide text is curated, reviewed data: it is not LLM output and not UI copy.
 * Write it to the rules in docs/guides-maintenance.md.
 */
export const GuideSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: Text.max(90),
  summary: Text.max(320),
  area: z.enum(GUIDE_AREAS),
  sectors: z.array(z.enum([...SECTOR_GROUP_IDS, 'all'])).min(1),
  countries: z.array(z.enum(COUNTRY_CODES)).min(1),
  cost: z.enum(GUIDE_COSTS),
  effort: z.enum(GUIDE_EFFORTS),
  skill: z.enum(GUIDE_SKILLS),
  youNeed: z.array(Text).min(1).max(6),
  tools: z
    .array(
      z.strictObject({
        name: Text,
        url: HttpsUrl,
        kind: z.enum(['assistant', 'built-in', 'app', 'open-source']),
        note: Text,
      }),
    )
    .min(1)
    .max(4),
  steps: z
    .array(
      z.strictObject({
        title: Text,
        body: Text,
        example: Text.optional(),
        tip: Text.optional(),
      }),
    )
    .min(4)
    .max(12),
  checks: z.array(Text).min(1).max(4),
  sources: z
    .array(
      z.strictObject({
        title: Text,
        url: HttpsUrl,
        kind: z.enum(['vendor', 'reviews', 'independent']),
      }),
    )
    .min(2)
    .max(6),
  checkedOn: z.iso.date(),
  priority: z.int().min(0),
});
export type Guide = z.infer<typeof GuideSchema>;
