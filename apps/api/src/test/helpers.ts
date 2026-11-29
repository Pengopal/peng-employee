/** Test-only builders shared by the API's service and route tests. */
import { industry, setMeta, vector } from '@peng/db';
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
