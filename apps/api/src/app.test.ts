import { describe, expect, it } from 'vite-plus/test';
import { createApp } from './app.ts';
import { makeDeps, post, seedIndustries } from './test/helpers.ts';

const req = { country: 'CA', description: 'A small bakery and cafe in Halifax' };

async function app(over = {}) {
  const d = await makeDeps(over);
  await seedIndustries(d.db);
  return createApp(d);
}

describe('app', () => {
  it('POST /api/industry/match returns a match with a request id header', async () => {
    const res = await (await app()).request('/api/industry/match', post(req));
    expect(res.status).toBe(200);
    expect(res.headers.get('X-Request-Id')).toMatch(/^[0-9a-f-]{36}$/);
    expect(((await res.json()) as { top: { code: string } }).top.code).toBe('311811');
  });
  it('invalid body → 400 generic error with requestId', async () => {
    const res = await (await app()).request('/api/industry/match', post({ description: 'hi' }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: expect.any(String), requestId: expect.any(String) });
  });
  it('unknown fields → 400', async () => {
    const res = await (await app()).request('/api/industry/match', post({ ...req, admin: true }));
    expect(res.status).toBe(400);
  });
  it('broken JSON → 400', async () => {
    expect((await (await app()).request('/api/industry/match', post('{"country":'))).status).toBe(
      400,
    );
  });
  it('body over 8KB → 413', async () => {
    const res = await (
      await app()
    ).request('/api/industry/match', post({ country: 'CA', description: 'x'.repeat(9000) }));
    expect(res.status).toBe(413);
    expect(await res.json()).toEqual({ error: expect.any(String), requestId: expect.any(String) });
  });
  it('unknown route → 404 JSON', async () => {
    const res = await (await app()).request('/api/nope');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: expect.any(String), requestId: expect.any(String) });
  });
  it('500 body never includes the stack or message', async () => {
    const logged: unknown[] = [];
    const a = await app({
      embedder: {
        model: 'x',
        embed: async () => {
          throw new Error('boom secret');
        },
      },
      log: (e: unknown) => logged.push(e),
    });
    const res = await a.request('/api/industry/match', post(req));
    expect(res.status).toBe(500);
    expect(await res.text()).not.toMatch(/at .*\.ts|boom/);
    expect(JSON.stringify(logged)).not.toMatch(/boom secret/);
  });
  it('sends security headers', async () => {
    const res = await (await app()).request('/api/industry/match', post(req));
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });
  it('API responses carry a locked-down CSP and cannot be framed', async () => {
    const res = await (await app()).request('/api/health');
    expect(res.headers.get('Content-Security-Policy')).toBe(
      "default-src 'none'; frame-ancestors 'none'",
    );
    expect(res.headers.get('X-Frame-Options')).toBe('DENY');
  });
});

describe('health and places', () => {
  it('GET /api/health reports data versions and no secret-looking values', async () => {
    const res = await (await app()).request('/api/health');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      ok: true,
      dataVersions: { CA: null, US: null, GB: null },
      embeddingModel: '@cf/baai/bge-m3',
    });
    expect(await (await (await app()).request('/api/health')).text()).not.toMatch(
      /key|secret|token/i,
    );
  });
  it('GET /api/places validates the country', async () => {
    expect((await (await app()).request('/api/places?country=XX&q=hali')).status).toBe(400);
    const res = await (await app()).request('/api/places?country=CA&q=h');
    expect(await res.json()).toEqual([]);
  });
});
