/** Test-only builders shared by the API's service and route tests. */
import { industry, occupation, place, setMeta, vector, wageSet } from '@peng/db';
import { createTestDb, type TestDb } from '@peng/db/test';
import { toBytes, type Embedder } from '@peng/shared';
import { vi } from 'vite-plus/test';
import type { AppDeps } from '../deps.ts';
import type { Provider } from '../llm/providers.ts';
import { clearIndexCache } from '../vector/index.ts';

export const DIM = 16;

/** Unit basis vector i. */
export const basis = (i: number, dim = DIM) => {
  const v = new Float32Array(dim);
  v[i] = 1;
  return v;
};

/** A query whose cosine with basis vector i is scores[i]. Needs sum(scores²) ≤ 1. */
export const queryFor = (scores: number[], dim = DIM) => {
  const v = new Float32Array(dim);
  scores.forEach((s, i) => (v[i] = s));
  const rest = 1 - scores.reduce((a, s) => a + s * s, 0);
  if (rest < -1e-9) throw new Error('scores too large');
  v[dim - 1] = Math.sqrt(Math.max(0, rest));
  return v;
};

export const vectorRow = (
  kind: 'industry' | 'occupation',
  country: string,
  code: string,
  v: Float32Array,
) => ({
  kind,
  country,
  code,
  data: Buffer.from(toBytes(v)),
});

/** A stub embedder that always returns `q`. */
export const stubEmbedder = (q: () => Float32Array) => {
  const embed = vi.fn(async (texts: string[]) => texts.map(() => q()));
  return { model: 'stub', embed } satisfies Embedder;
};

export const PROVIDERS: Provider[] = [
  { name: 'groq', baseUrl: 'https://llm-a.test/v1', apiKey: 'gsk_TESTKEY', model: 'a' },
  { name: 'gemini', baseUrl: 'https://llm-b.test/v1', apiKey: 'AIzaTESTKEY', model: 'b' },
];

export const chatOk = (value: unknown) =>
  new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(value) } }] }), {
    status: 200,
  });

/** fetch stub that answers LLM calls in order with `answers`, repeating the last one. */
export const llmFetch = (...answers: (() => Response)[]) => {
  let i = 0;
  return vi.fn(async (_url: string | URL | Request, _init?: RequestInit) =>
    answers.length === 0
      ? new Response('down', { status: 503 })
      : answers[Math.min(i++, answers.length - 1)]!(),
  );
};

export const llmDown = () => llmFetch(() => new Response('down', { status: 503 }));

export const INDUSTRIES = [
  {
    code: '311811',
    title: 'Retail Bakeries',
    definition:
      'This industry comprises retail bakeries that bake on site. They sell bread and pastries.',
    examples: ['Bakeries, retail'],
  },
  {
    code: '722515',
    title: 'Snack and Nonalcoholic Beverage Bars',
    definition:
      'This industry comprises coffee shops and snack bars. Customers order at a counter.',
    examples: ['Coffee shops'],
  },
  {
    code: '722511',
    title: 'Full-Service Restaurants',
    definition:
      'This industry comprises restaurants with table service. Food is served to seated customers.',
    examples: ['Diners'],
  },
  {
    code: '445291',
    title: 'Baked Goods Retailers',
    definition: 'This industry comprises stores selling baked goods made elsewhere.',
    examples: [],
  },
  {
    code: '311812',
    title: 'Commercial Bakeries',
    definition: 'This industry comprises bakeries that make bread for wholesale.',
    examples: [],
  },
  {
    code: '722330',
    title: 'Mobile Food Services',
    definition: 'This industry comprises food trucks and carts.',
    examples: [],
  },
  {
    code: '311821',
    title: 'Cookie and Cracker Manufacturing',
    definition: 'This industry comprises cookie makers.',
    examples: [],
  },
];

export async function seedIndustries(db: TestDb): Promise<void> {
  await db.insert(industry).values(INDUSTRIES);
  await db
    .insert(vector)
    .values(INDUSTRIES.map((x, i) => vectorRow('industry', '*', x.code, basis(i))));
  await setMeta(db, 'dataVersion:industry', 'NAICS:test');
}

export async function makeDeps(
  over: Partial<AppDeps> & { db?: TestDb } = {},
): Promise<AppDeps & { db: TestDb }> {
  clearIndexCache();
  const db = over.db ?? (await createTestDb());
  let n = 0;
  return {
    embedder: stubEmbedder(() => queryFor([0.8, 0.5])),
    providers: PROVIDERS,
    dailyCap: 100,
    fetchFn: llmDown() as unknown as typeof fetch,
    rateLimit: async () => true,
    verifyTurnstile: async () => true,
    now: () => new Date('2026-11-29T12:00:00Z'),
    newId: () => `plan_${String(++n).padStart(16, '0')}`,
    log: () => {},
    ...over,
    db,
  };
}

export const post = (body: unknown) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});

/** Occupations in index order: OCCUPATIONS[i] has basis vector i. Legislators is closest to PLAN_QUERY. */
export const OCCUPATIONS = [
  ['00010', 'Legislators'],
  ['63202', 'Bakers'],
  ['65201', 'Food counter attendants'],
  ['62020', 'Food service supervisors'],
  ['64100', 'Retail salespersons'],
  ['13100', 'Administrative officers'],
  ['11100', 'Financial auditors and accountants'],
  ['99999', 'Occupation with no wage'],
  ['65310', 'Light duty cleaners'],
  ['14400', 'Shippers and receivers'],
].map(([code, title]) => ({
  country: 'CA',
  code: code!,
  title: title!,
  definition: `${title} do their work. They do it well. They also rest.`,
  exampleTitles: [],
  duties: '',
}));

export const PLAN_QUERY = () => queryFor([0.5, 0.4, 0.35, 0.3, 0.25, 0.2, 0.15, 0.1, 0.1, 0.1]);

const wageRow = (
  geoLevel: 'area' | 'region' | 'national',
  geoCode: string,
  geoName: string,
  median: number,
) => ({
  geoLevel,
  geoCode,
  geoName,
  low: median - 2,
  median,
  high: median + 5,
  average: null,
  isAnnual: false,
  comment: null,
  source: null,
  refPeriod: null,
});

export const HALIFAX = {
  n: 1,
  id: 'ca-1209034',
  country: 'CA',
  name: 'Halifax',
  nameNormalized: 'halifax',
  regionCode: 'NS',
  regionName: 'Nova Scotia',
  areaCode: 'ER1250',
  areaName: 'Halifax',
  population: 439819,
};
export const MONCTON = {
  n: 2,
  id: 'ca-1307022',
  country: 'CA',
  name: 'Moncton',
  nameNormalized: 'moncton',
  regionCode: 'NB',
  regionName: 'New Brunswick',
  areaCode: 'ER1320',
  areaName: 'Moncton--Richibucto',
  population: 79470,
};

/** Occupations, vectors, wages and two places for plan tests. */
export async function seedPlanData(db: TestDb): Promise<void> {
  await seedIndustries(db);
  await db.insert(occupation).values(OCCUPATIONS);
  await db
    .insert(vector)
    .values(OCCUPATIONS.map((o, i) => vectorRow('occupation', 'CA', o.code, basis(i))));
  await db.insert(wageSet).values(
    OCCUPATIONS.filter((o) => o.code !== '99999').map((o) => ({
      country: 'CA',
      occupationCode: o.code,
      dataVersion: 'CA:test',
      source: 'Job Bank',
      refPeriod: '2024-2025',
      rows:
        o.code === '63202'
          ? [
              wageRow('national', 'CA', 'Canada', 20),
              wageRow('region', 'NS', 'Nova Scotia', 18),
              wageRow('area', 'ER1250', 'Halifax', 17),
            ]
          : [wageRow('national', 'CA', 'Canada', 25)],
    })),
  );
  await db.insert(place).values([HALIFAX, MONCTON]);
  await setMeta(db, 'dataVersion:CA', 'CA:test');
}

export const planRequest = {
  country: 'CA' as const,
  description: 'A small bakery and cafe in Halifax',
  placeId: HALIFAX.id,
  teamSize: '1' as const,
  industryCode: '311811',
  mode: 'ranked' as const,
  turnstileToken: 'turnstile-token-XYZ',
};
