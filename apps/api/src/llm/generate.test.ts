import { llmCallLog } from '@peng/db';
import { createTestDb, type TestDb } from '@peng/db/test';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { z } from 'zod';
import { generateStructured, LlmUnavailableError } from './generate.ts';
import { providersFromEnv, type Provider } from './providers.ts';

const Schema = z.strictObject({ answer: z.string() });
const v = { answer: 'yes' };

const providers: Provider[] = [
  { name: 'groq', baseUrl: 'https://api.groq.com/openai/v1', apiKey: 'gsk_SECRET', model: 'g' },
  { name: 'gemini', baseUrl: 'https://gem.example/openai', apiKey: 'AIzaSECRET', model: 'm' },
];

type Fetch = typeof fetch;
const chat = (content: string) =>
  new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 });
const ok = (value: unknown) => () => chat(JSON.stringify(value));
const status =
  (code: number, body = 'nope') =>
  () =>
    new Response(body, { status: code });
const hang = () => () => new Promise<Response>(() => {});
const seq = (...fs: (() => Response | Promise<Response>)[]) => {
  let i = 0;
  return vi.fn(async () => fs[Math.min(i++, fs.length - 1)]!()) as unknown as Fetch;
};
const always = (f: () => Response) => vi.fn(async () => f()) as unknown as Fetch;

let db: TestDb;
beforeEach(async () => {
  db = await createTestDb();
});

const gen = (o: { fetchFn: Fetch; dailyCap?: number; timeoutMs?: number }) =>
  generateStructured({
    kind: 'rank',
    schema: Schema,
    system: 'sys',
    user: 'usr',
    providers,
    db,
    dailyCap: o.dailyCap ?? 100,
    fetchFn: o.fetchFn,
    timeoutMs: o.timeoutMs,
  });
const logs = () => db.select().from(llmCallLog).orderBy(llmCallLog.id);
const calls = (f: Fetch) => (f as unknown as ReturnType<typeof vi.fn>).mock.calls;

describe('generateStructured', () => {
  it('first provider ok', async () => {
    const r = await gen({ fetchFn: seq(ok(v)) });
    expect(r).toEqual({ value: v, provider: 'groq', model: 'g', providerIndex: 0 });
  });
  it('429 → next', async () => {
    expect((await gen({ fetchFn: seq(status(429), ok(v)) })).provider).toBe('gemini');
  });
  it('schema-invalid → next', async () => {
    expect((await gen({ fetchFn: seq(ok({ bad: 1 }), ok(v)) })).provider).toBe('gemini');
  });
  it('non-JSON content → next', async () => {
    expect((await gen({ fetchFn: seq(() => chat('not json'), ok(v)) })).provider).toBe('gemini');
  });
  it('timeout → next', async () => {
    expect((await gen({ timeoutMs: 10, fetchFn: seq(hang(), ok(v)) })).provider).toBe('gemini');
  });
  it('all fail → LlmUnavailableError', async () => {
    await expect(gen({ fetchFn: always(status(500)) })).rejects.toBeInstanceOf(LlmUnavailableError);
  });
  it('no providers → LlmUnavailableError', async () => {
    await expect(
      generateStructured({
        kind: 'rank',
        schema: Schema,
        system: 's',
        user: 'u',
        providers: [],
        db,
        dailyCap: 9,
      }),
    ).rejects.toBeInstanceOf(LlmUnavailableError);
  });
  it('cap reached → throws without fetching', async () => {
    const now = Date.now();
    await db.insert(llmCallLog).values(
      [1, 2, 3].map(() => ({
        kind: 'rank',
        provider: 'groq',
        model: 'g',
        latencyMs: 1,
        outcome: 'ok' as const,
        createdAt: now,
      })),
    );
    const f = always(status(500));
    await expect(gen({ dailyCap: 3, fetchFn: f })).rejects.toBeInstanceOf(LlmUnavailableError);
    expect(calls(f)).toHaveLength(0);
  });
  it("yesterday's calls don't count toward the cap", async () => {
    await db.insert(llmCallLog).values({
      kind: 'rank',
      provider: 'groq',
      model: 'g',
      latencyMs: 1,
      outcome: 'ok',
      createdAt: Date.now() - 2 * 86_400_000,
    });
    expect((await gen({ dailyCap: 1, fetchFn: seq(ok(v)) })).provider).toBe('groq');
  });
  it('logs one row per attempt', async () => {
    await gen({ fetchFn: seq(status(429), ok(v)) });
    expect((await logs()).map((l) => [l.provider, l.outcome])).toEqual([
      ['groq', 'rate_limited'],
      ['gemini', 'ok'],
    ]);
  });
  it('never logs or throws the api key or provider error body', async () => {
    const err = await gen({ fetchFn: always(status(401, 'invalid key gsk_SECRET')) }).catch(
      (e: Error) => e,
    );
    expect((err as Error).message).not.toMatch(/SECRET|invalid key/);
    expect(JSON.stringify(await logs())).not.toMatch(/SECRET|invalid key|usr|sys/);
  });
  it('sends json_schema response_format and the key only to the provider baseUrl', async () => {
    const f = seq(ok(v));
    await gen({ fetchFn: f });
    const [url, init] = calls(f)[0] as [string, RequestInit];
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer gsk_SECRET');
    const body = JSON.parse(init.body as string);
    expect(body.response_format.type).toBe('json_schema');
    expect(body.response_format.json_schema.name).toBe('rank');
    expect(body.temperature).toBe(0.2);
    expect(body.messages).toEqual([
      { role: 'system', content: 'sys' },
      { role: 'user', content: 'usr' },
    ]);
  });
  it('400 about response_format → one retry on the same provider with json_object', async () => {
    const f = seq(status(400, '{"error":"response_format json_schema not supported"}'), ok(v));
    const r = await gen({ fetchFn: f });
    expect(r.provider).toBe('groq');
    const retry = JSON.parse((calls(f)[1] as [string, RequestInit])[1].body as string);
    expect(retry.response_format).toEqual({ type: 'json_object' });
    expect(retry.messages[0].content).toMatch(/JSON Schema/);
  });
});

describe('providersFromEnv', () => {
  it('keeps providers with keys, in order, with default and configured models', () => {
    const p = providersFromEnv({
      GROQ_API_KEY: 'a',
      OPENROUTER_API_KEY: 'c',
      LLM_OPENROUTER_MODEL: 'x/y:free',
    });
    expect(p.map((x) => [x.name, x.baseUrl, x.model])).toEqual([
      ['groq', 'https://api.groq.com/openai/v1', 'openai/gpt-oss-120b'],
      ['openrouter', 'https://openrouter.ai/api/v1', 'x/y:free'],
    ]);
  });
  it('ignores blank and placeholder keys', () => {
    expect(providersFromEnv({ GROQ_API_KEY: '  ', GEMINI_API_KEY: 'replace-me' })).toEqual([]);
  });
});
