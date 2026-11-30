import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { api, ApiError } from './client.ts';

const plan = {
  id: 'p_abc123',
  createdAt: '2026-11-29T12:00:00.000Z',
  country: 'CA',
  mode: 'ranked',
  budget: null,
  teamSize: '2-5',
  industry: { code: '311811', title: 'Retail bakeries' },
  location: {
    placeName: 'Halifax',
    regionCode: 'NS',
    regionName: 'Nova Scotia',
    areaName: 'Halifax',
  },
  degraded: false,
  roles: [],
  dataVersion: 'ca-2025',
};

function reply(status: number, body: unknown, headers: Record<string, string> = {}) {
  return vi.fn(
    async (_input: string, _init?: RequestInit) =>
      new Response(JSON.stringify(body), { status, headers }),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('api client', () => {
  it('returns a response that passes its schema', async () => {
    vi.stubGlobal('fetch', reply(200, plan));
    await expect(api.getPlan('p_abc123')).resolves.toEqual({ ...plan, guides: [] }); // a plan saved before guides gets none
  });

  it('throws ApiError with status and requestId', async () => {
    vi.stubGlobal('fetch', reply(429, { error: 'Too many plans', requestId: 'req-1' }));
    const err = await api.getPlan('p_abc123').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({ status: 429, requestId: 'req-1' });
  });

  it('falls back to the X-Request-Id header when the body has none', async () => {
    vi.stubGlobal('fetch', reply(500, 'oops', { 'X-Request-Id': 'req-2' }));
    await expect(api.getPlan('p_abc123')).rejects.toMatchObject({
      status: 500,
      requestId: 'req-2',
    });
  });

  it('rejects a response failing its schema', async () => {
    vi.stubGlobal('fetch', reply(200, { ...plan, country: 'FR' }));
    await expect(api.getPlan('p_abc123')).rejects.toBeInstanceOf(ApiError);
  });

  it('turns a network failure into ApiError with status 0', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      }),
    );
    await expect(api.getPlan('p_abc123')).rejects.toMatchObject({ status: 0, requestId: null });
  });

  it('sends JSON to the plan endpoint and encodes path and query values', async () => {
    const fetchMock = reply(200, []);
    vi.stubGlobal('fetch', fetchMock);
    await api.searchPlaces('CA', 'st john’s & co');
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/places?country=CA&q=st+john%E2%80%99s+%26+co',
      expect.objectContaining({ method: 'GET' }),
    );

    const post = reply(201, plan);
    vi.stubGlobal('fetch', post);
    await api.createPlan({
      country: 'CA',
      description: 'A bakery and café in town',
      placeId: 'ca-halifax',
      teamSize: '2-5',
      industryCode: '311811',
      mode: 'ranked',
      turnstileToken: 'token',
    });
    const [url, init = {}] = post.mock.calls[0] ?? [];
    expect(url).toBe('/api/plans');
    expect(init.method).toBe('POST');
    expect(new Headers(init.headers).get('Content-Type')).toBe('application/json');
    expect(JSON.parse(init.body as string)).toMatchObject({ placeId: 'ca-halifax' });
  });

  it('encodes the plan id in the path', async () => {
    const fetchMock = reply(404, { error: 'Not found.', requestId: 'r' });
    vi.stubGlobal('fetch', fetchMock);
    await api.getPlan('../x').catch(() => undefined);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/plans/..%2Fx');
  });
});
