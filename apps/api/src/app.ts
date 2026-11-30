import { getMeta } from '@peng/db';
import {
  COUNTRY_CODES,
  CountrySchema,
  EMBEDDING_MODEL,
  IndustryMatchRequestSchema,
  PlanRequestSchema,
  type CountryCode,
} from '@peng/shared';
import { Hono, type Context } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { secureHeaders } from 'hono/secure-headers';
import type { z } from 'zod';
import type { AppDeps } from './deps.ts';
import { errorBody, HttpError, type ErrorStatus } from './errors.ts';
import { matchIndustry } from './services/industry.ts';
import { searchPlaces } from './services/places.ts';
import { createPlan, getPlan } from './services/plan.ts';

export type Env = { Variables: { requestId: string } };

const MAX_BODY = 8 * 1024;
/** Plan IDs are nanoid(21). Anything else is a 404 without touching the database. */
const PLAN_ID = /^[A-Za-z0-9_-]{21}$/;

/** Parse and validate a JSON body. Anything wrong is a plain 400; Zod's details are not sent. */
export async function readJson<T>(c: Context<Env>, schema: z.ZodType<T>): Promise<T> {
  let raw: unknown;
  try {
    raw = await c.req.json();
  } catch {
    throw new HttpError(400);
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new HttpError(400);
  return parsed.data;
}

/** The API. Routes are added by `routes` so tests can build the app with stub dependencies. */
export function createApp(deps: AppDeps): Hono<Env> {
  const app = new Hono<Env>();

  app.use('/api/*', async (c, next) => {
    const id = crypto.randomUUID();
    c.set('requestId', id);
    c.header('X-Request-Id', id);
    c.header('Cache-Control', 'no-store');
    await next();
  });
  // JSON only: nothing in an API response may load, run or be framed.
  app.use(
    '/api/*',
    secureHeaders({
      contentSecurityPolicy: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] },
      xFrameOptions: 'DENY',
    }),
  );
  app.use(
    '/api/*',
    bodyLimit({
      maxSize: MAX_BODY,
      onError: (c) => c.json(errorBody(413, c.get('requestId')), 413),
    }),
  );

  app.get('/api/health', async (c) => {
    const dataVersions = Object.fromEntries(
      await Promise.all(
        COUNTRY_CODES.map(async (cc) => [cc, await getMeta(deps.db, `dataVersion:${cc}`)]),
      ),
    ) as Record<CountryCode, string | null>;
    return c.json({ ok: true, dataVersions, embeddingModel: EMBEDDING_MODEL });
  });

  app.get('/api/places', async (c) => {
    const country = CountrySchema.safeParse(c.req.query('country'));
    if (!country.success) throw new HttpError(400);
    const q = (c.req.query('q') ?? '').slice(0, 64);
    return c.json(await searchPlaces(deps.db, country.data, q));
  });

  app.post('/api/industry/match', async (c) => {
    const req = await readJson(c, IndustryMatchRequestSchema);
    return c.json(await matchIndustry(deps, req));
  });

  app.post('/api/plans', async (c) => {
    const req = await readJson(c, PlanRequestSchema);
    const ip = c.req.header('CF-Connecting-IP') ?? 'unknown';
    // Guards run before any embedding or LLM work.
    if (!(await deps.rateLimit(ip))) throw new HttpError(429);
    if (!(await deps.verifyTurnstile(req.turnstileToken, ip))) throw new HttpError(403);
    return c.json(await createPlan(deps, req), 201);
  });

  app.get('/api/plans/:id', async (c) => {
    const id = c.req.param('id');
    if (!PLAN_ID.test(id)) throw new HttpError(404);
    const found = await getPlan(deps, id);
    if (!found) throw new HttpError(404);
    c.header('X-Robots-Tag', 'noindex');
    return c.json(found);
  });

  app.notFound((c) => c.json(errorBody(404, c.get('requestId') ?? crypto.randomUUID()), 404));
  app.onError((err, c) => {
    const requestId = c.get('requestId') ?? crypto.randomUUID();
    const status: ErrorStatus = err instanceof HttpError ? err.status : 500;
    // Log the error type only: messages can carry user text or provider details.
    if (status === 500) deps.log({ event: 'unhandled_error', requestId, name: err.name });
    return c.json(errorBody(status, requestId), status);
  });
  return app;
}
