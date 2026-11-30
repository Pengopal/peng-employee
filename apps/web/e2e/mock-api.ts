import type { Page } from '@playwright/test';
import type { Plan, PlanRequest } from '@peng/shared';
import { bakeryMatch, caPlan, halifax } from '../src/test/fixtures.ts';

/** A Turnstile stand-in: renders nothing and passes at once, like Cloudflare's always-pass test key. */
const TURNSTILE_STUB = `window.turnstile = {
  render: function (el, o) { setTimeout(function () { o.callback('e2e-token'); }, 50); return 'w1'; },
  remove: function () {},
};`;

/**
 * Answers every `/api/*` call with the CA fixtures and remembers created plans, so a shared link opens the
 * same plan. `preload` adds saved plans that open by link (`/plan/<id>`). Each test gets its own store.
 */
export async function mockApi(
  page: Page,
  preload: Plan[] = [],
): Promise<{ requests: PlanRequest[] }> {
  const plans = new Map<string, Plan>(preload.map((p) => [p.id, p]));
  const requests: PlanRequest[] = [];
  const json = (body: unknown, status = 200) => ({
    status,
    contentType: 'application/json',
    headers: { 'X-Request-Id': 'e2e' },
    body: JSON.stringify(body),
  });
  const ctx = page.context();

  await ctx.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: TURNSTILE_STUB }),
  );
  await ctx.route('**/api/places?*', (route) => route.fulfill(json([halifax])));
  await ctx.route('**/api/industry/match', (route) => route.fulfill(json(bakeryMatch)));
  await ctx.route('**/api/plans', async (route) => {
    const req = route.request().postDataJSON() as PlanRequest;
    requests.push(req);
    const plan: Plan = {
      ...caPlan,
      // Real plan ids are 21 characters (nanoid); the guide page only links back to one that looks real.
      id: `p_e2e${requests.length - 1}`.padEnd(21, 'x'),
      mode: req.mode,
      budget: req.budget ?? null,
      teamSize: req.teamSize,
    };
    plans.set(plan.id, plan);
    await route.fulfill(json(plan, 201));
  });
  await ctx.route('**/api/plans/*', (route) => {
    const id = decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop() ?? '');
    const plan = plans.get(id);
    return route.fulfill(plan ? json(plan) : json({ error: 'not_found', requestId: 'e2e' }, 404));
  });
  return { requests };
}
