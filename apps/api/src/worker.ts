/**
 * Cloudflare Worker entry. `/api/*` goes to the Hono app; everything else is the built web app,
 * served by the assets binding (see wrangler.jsonc). Secrets come from Wrangler secrets or `.dev.vars`.
 */
import type { D1Database, ExecutionContext, ScheduledController } from '@cloudflare/workers-types';
import { createD1Db } from '@peng/db';
import { fakeEmbedder, type Embedder } from '@peng/shared';
import { nanoid } from 'nanoid';
import { createApp } from './app.ts';
import type { AppDeps } from './deps.ts';
import { workersAiEmbedder, type AiBinding } from './embed/workers-ai.ts';
import { rateLimiter, type RateLimitBinding } from './guards/rate-limit.ts';
import { verifyTurnstile } from './guards/turnstile.ts';
import { cleanup } from './jobs/cleanup.ts';
import { providersFromEnv, type LlmEnv } from './llm/providers.ts';

export interface WorkerEnv extends LlmEnv {
  DB: D1Database;
  AI?: AiBinding;
  /** 'fake' only in the local offline environment. */
  EMBEDDINGS?: string;
  PLAN_LIMITER?: RateLimitBinding;
  TURNSTILE_SECRET?: string;
  LLM_DAILY_CAP?: string;
}

const DEFAULT_DAILY_CAP = 800;

export function dailyCapFrom(v: string | undefined): number {
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 ? n : DEFAULT_DAILY_CAP;
}

/** Workers AI, or fake vectors when the local-only `offline` environment asks for them. */
export function embedderFrom(env: Pick<WorkerEnv, 'AI' | 'EMBEDDINGS'>): Embedder {
  if (env.EMBEDDINGS === 'fake') return fakeEmbedder();
  if (!env.AI) throw new Error('The AI binding is missing');
  return workersAiEmbedder(env.AI);
}

export function depsFromEnv(env: WorkerEnv): AppDeps {
  return {
    db: createD1Db(env.DB),
    embedder: embedderFrom(env),
    providers: providersFromEnv(env),
    dailyCap: dailyCapFrom(env.LLM_DAILY_CAP),
    fetchFn: (input, init) => fetch(input, init),
    rateLimit: rateLimiter(env.PLAN_LIMITER),
    verifyTurnstile: verifyTurnstile(env.TURNSTILE_SECRET),
    now: () => new Date(),
    newId: () => nanoid(),
    log: (event) => console.log(JSON.stringify(event)),
  };
}

export default {
  fetch(request: Request, env: WorkerEnv): Response | Promise<Response> {
    return createApp(depsFromEnv(env)).fetch(request);
  },
  scheduled(_controller: ScheduledController, env: WorkerEnv, ctx: ExecutionContext): void {
    ctx.waitUntil(cleanup(createD1Db(env.DB), new Date()));
  },
};
