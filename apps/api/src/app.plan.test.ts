import { describe, expect, it, vi } from 'vite-plus/test';
import { createApp } from './app.ts';
import {
  chatOk,
  llmFetch,
  makeDeps,
  PLAN_QUERY,
  planRequest as req,
  post,
  seedPlanData,
  stubEmbedder,
} from './test/helpers.ts';
import type { AppDeps } from './deps.ts';

const ranked = () =>
  chatOk({
    roles: ['63202', '65201', '62020'].map((code) => ({
      code,
      tier: 'first',
      reason: 'Plain reason.',
      suggested_hours: 'part',
    })),
  });

async function setup(over: Partial<Omit<AppDeps, 'db'>> = {}) {
  const embedder = stubEmbedder(PLAN_QUERY);
  const d = await makeDeps({
    embedder,
    fetchFn: llmFetch(ranked) as unknown as typeof fetch,
    ...over,
  });
  await seedPlanData(d.db);
  return { app: createApp(d), d, embedSpy: embedder.embed };
}
const withIp = (init: RequestInit) => ({
  ...init,
  headers: { ...(init.headers as object), 'CF-Connecting-IP': '203.0.113.9' },
});

describe('plan routes', () => {
  it('POST /api/plans → 201 with the plan, then GET returns it with noindex', async () => {
    const { app } = await setup();
    const res = await app.request('/api/plans', withIp(post(req)));
    expect(res.status).toBe(201);
    const plan = (await res.json()) as { id: string; roles: unknown[] };
    expect(plan.roles).toHaveLength(3);
    const got = await app.request(`/api/plans/${plan.id}`);
    expect(got.status).toBe(200);
    expect(got.headers.get('X-Robots-Tag')).toBe('noindex');
    expect(await got.json()).toEqual(plan);
  });
  it('passes the client IP to the guards', async () => {
    const rateLimit = vi.fn(async () => true);
    const verifyTurnstile = vi.fn(async () => true);
    const { app } = await setup({ rateLimit, verifyTurnstile });
    await app.request('/api/plans', withIp(post(req)));
    expect(rateLimit).toHaveBeenCalledWith('203.0.113.9');
    expect(verifyTurnstile).toHaveBeenCalledWith(req.turnstileToken, '203.0.113.9');
  });
  it('429 before any embedding when rate-limited', async () => {
    const { app, embedSpy } = await setup({ rateLimit: async () => false });
    const res = await app.request('/api/plans', withIp(post(req)));
    expect(res.status).toBe(429);
    expect(embedSpy).not.toHaveBeenCalled();
  });
  it('403 when Turnstile fails, before any embedding', async () => {
    const { app, embedSpy } = await setup({ verifyTurnstile: async () => false });
    expect((await app.request('/api/plans', withIp(post(req)))).status).toBe(403);
    expect(embedSpy).not.toHaveBeenCalled();
  });
  it('400 for a budget-mode request without a budget', async () => {
    const { app } = await setup();
    expect((await app.request('/api/plans', withIp(post({ ...req, mode: 'budget' })))).status).toBe(
      400,
    );
  });
  it('malformed id → 404 without a DB query', async () => {
    const { app, d } = await setup();
    const spy = vi.spyOn(d.db, 'select');
    expect((await app.request("/api/plans/' OR 1=1")).status).toBe(404);
    expect((await app.request('/api/plans/short')).status).toBe(404);
    expect(spy).not.toHaveBeenCalled();
  });
  it('unknown well-formed id → 404', async () => {
    const { app } = await setup();
    expect((await app.request(`/api/plans/${'a'.repeat(21)}`)).status).toBe(404);
  });
});
