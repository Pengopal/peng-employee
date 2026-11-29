import { llmCallLog, type Db } from '@peng/db';
import { and, count, eq, gte } from 'drizzle-orm';
import { z } from 'zod';
import type { Provider } from './providers.ts';

/** Every provider failed, none is configured, or today's call cap is used up. Carries no provider details. */
export class LlmUnavailableError extends Error {
  constructor() {
    super('No language model is available right now');
    this.name = 'LlmUnavailableError';
  }
}

type Outcome = 'ok' | 'rate_limited' | 'error' | 'timeout' | 'invalid';

export interface GenerateOptions<T> {
  kind: 'industry' | 'rank';
  schema: z.ZodType<T>;
  system: string;
  user: string;
  providers: Provider[];
  db: Db;
  dailyCap: number;
  fetchFn?: typeof fetch;
  timeoutMs?: number;
}

export interface Generated<T> {
  value: T;
  provider: string;
  model: string;
  providerIndex: number;
}

const DAY_MS = 86_400_000;

async function okCallsToday(db: Db, now: number): Promise<number> {
  const startOfDay = now - (now % DAY_MS); // UTC midnight
  const [row] = await db
    .select({ n: count() })
    .from(llmCallLog)
    .where(and(eq(llmCallLog.outcome, 'ok'), gte(llmCallLog.createdAt, startOfDay)));
  return row?.n ?? 0;
}

class Timeout extends Error {}

/** Resolve with the fetch, or reject with Timeout. Aborts the request on timeout. */
async function withTimeout(
  fetchFn: typeof fetch,
  url: string,
  init: RequestInit,
  ms: number,
): Promise<Response> {
  const ctrl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      ctrl.abort();
      reject(new Timeout());
    }, ms);
  });
  try {
    return await Promise.race([fetchFn(url, { ...init, signal: ctrl.signal }), timeout]);
  } finally {
    clearTimeout(timer);
  }
}

type Attempt<T> =
  | { outcome: 'ok'; value: T }
  | { outcome: Exclude<Outcome, 'ok'>; formatRejected?: boolean };

async function attempt<T>(
  o: GenerateOptions<T>,
  p: Provider,
  jsonSchema: unknown,
  fallbackFormat: boolean,
): Promise<Attempt<T>> {
  const system = fallbackFormat
    ? `${o.system}\n\nReply with only a JSON object that matches this JSON Schema:\n${JSON.stringify(jsonSchema)}`
    : o.system;
  const body = {
    model: p.model,
    temperature: 0.2,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: o.user },
    ],
    response_format: fallbackFormat
      ? { type: 'json_object' }
      : { type: 'json_schema', json_schema: { name: o.kind, strict: true, schema: jsonSchema } },
  };
  let res: Response;
  try {
    res = await withTimeout(
      o.fetchFn ?? fetch,
      `${p.baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${p.apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
      o.timeoutMs ?? 15_000,
    );
  } catch (e) {
    return { outcome: e instanceof Timeout ? 'timeout' : 'error' };
  }
  if (res.status === 429) return { outcome: 'rate_limited' };
  if (!res.ok) {
    // The body is read only to spot an unsupported response_format; it is never logged or returned.
    const formatRejected =
      res.status === 400 &&
      !fallbackFormat &&
      /response_format|json_schema/i.test(await res.text().catch(() => ''));
    return { outcome: 'error', formatRejected };
  }
  try {
    const json = (await res.json()) as { choices?: { message?: { content?: unknown } }[] };
    const content = json.choices?.[0]?.message?.content;
    if (typeof content !== 'string') return { outcome: 'invalid' };
    const parsed = o.schema.safeParse(JSON.parse(content));
    return parsed.success ? { outcome: 'ok', value: parsed.data } : { outcome: 'invalid' };
  } catch {
    return { outcome: 'invalid' };
  }
}

/**
 * Ask each provider in turn for JSON matching `schema`. A provider is skipped on 429, error,
 * timeout or invalid output. One row per attempt goes to `llm_call_log` (no prompts, keys or bodies).
 */
export async function generateStructured<T>(o: GenerateOptions<T>): Promise<Generated<T>> {
  if (o.providers.length === 0) throw new LlmUnavailableError();
  if ((await okCallsToday(o.db, Date.now())) >= o.dailyCap) throw new LlmUnavailableError();
  const jsonSchema = z.toJSONSchema(o.schema);

  for (const [providerIndex, p] of o.providers.entries()) {
    let fallbackFormat = false;
    for (;;) {
      const started = Date.now();
      const r = await attempt(o, p, jsonSchema, fallbackFormat);
      await o.db.insert(llmCallLog).values({
        kind: o.kind,
        provider: p.name,
        model: p.model,
        latencyMs: Date.now() - started,
        outcome: r.outcome,
        createdAt: Date.now(),
      });
      if (r.outcome === 'ok')
        return { value: r.value, provider: p.name, model: p.model, providerIndex };
      if (r.formatRejected && !fallbackFormat) {
        fallbackFormat = true;
        continue;
      }
      break;
    }
  }
  throw new LlmUnavailableError();
}
