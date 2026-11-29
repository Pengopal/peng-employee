import { describe, expect, it, vi } from 'vite-plus/test';
import {
  EMBEDDING_DIM,
  fakeEmbedder,
  fromBytes,
  industryText,
  l2Normalize,
  occupationText,
  parseEmbeddingResponse,
  restEmbedder,
  toBytes,
} from './embed.ts';

const vec = (n: number, fill = 0.1) => Array.from({ length: n }, () => fill);
const unit = (n: number, at: number) => Array.from({ length: n }, (_, i) => (i === at ? 1 : 0));
const ok = (body: unknown) => async () => new Response(JSON.stringify(body), { status: 200 });

describe('texts', () => {
  it('occupationText joins title, examples, definition and duties', () => {
    const t = occupationText({
      title: 'Bakers',
      exampleTitles: ['baker', 'head baker'],
      definition: 'Bakers bake.',
      duties: 'Prepare dough\nBake',
    });
    expect(t).toBe('Bakers. baker, head baker. Bakers bake. Prepare dough; Bake');
  });
  it('industryText joins title, definition and examples', () => {
    const t = industryText({ title: 'Bakeries', definition: 'Makes bread.', examples: ['a', 'b'] });
    expect(t).toBe('Bakeries. Makes bread. a; b');
  });
});

describe('vector bytes', () => {
  it('round-trips through little-endian bytes', () => {
    const v = new Float32Array([0.5, -0.25, 1e-3]);
    expect(Array.from(fromBytes(toBytes(v)))).toEqual(Array.from(v));
  });
  it('l2Normalize gives unit length', () => {
    const v = l2Normalize(new Float32Array([3, 4]));
    expect(Array.from(v)).toEqual([0.6000000238418579, 0.800000011920929]);
  });
});

describe('parseEmbeddingResponse', () => {
  it('reads { result: { data } }', () => {
    const out = parseEmbeddingResponse({ result: { shape: [1, 4], data: [vec(4)] } }, 4);
    expect(out).toHaveLength(1);
    expect(out[0]).toBeInstanceOf(Float32Array);
  });
  it('reads { response } from the binding', () => {
    expect(parseEmbeddingResponse({ response: [vec(4), vec(4)] }, 4)).toHaveLength(2);
  });
  it('rejects the wrong dimension', () => {
    expect(() => parseEmbeddingResponse({ data: [vec(3)] }, 4)).toThrow(/dimension/);
  });
});

describe('restEmbedder', () => {
  it('posts all texts once and returns vectors in order', async () => {
    const fetchFn = vi.fn(
      ok({ success: true, result: { data: [unit(EMBEDDING_DIM, 1), unit(EMBEDDING_DIM, 2)] } }),
    );
    const out = await restEmbedder('acct', 'tok', fetchFn).embed(['a', 'b']);
    expect(out.map((v) => v.indexOf(1))).toEqual([1, 2]);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.cloudflare.com/client/v4/accounts/acct/ai/run/@cf/baai/bge-m3');
    expect(JSON.parse(init.body as string)).toEqual({ text: ['a', 'b'] });
  });
  it('never includes the token or the provider body in thrown errors', async () => {
    const fail = async () => new Response('bad SECRET-echo', { status: 500 });
    const err = await restEmbedder('acct', 'SECRET', fail)
      .embed(['x'])
      .catch((e: Error) => e);
    expect(err).toBeInstanceOf(Error);
    expect((err as Error).message).toMatch(/HTTP 500/);
    expect((err as Error).message).not.toMatch(/SECRET/);
  });
  it('returns an empty list without calling the API', async () => {
    const fetchFn = vi.fn(ok({}));
    expect(await restEmbedder('a', 't', fetchFn).embed([])).toEqual([]);
    expect(fetchFn).not.toHaveBeenCalled();
  });
});

describe('fakeEmbedder', () => {
  it('is deterministic, unit length, and closer for texts sharing words', async () => {
    const e = fakeEmbedder(64);
    const [a, a2, b, c] = await e.embed([
      'bread baker',
      'bread baker',
      'bread oven',
      'truck driver',
    ]);
    const dot = (x: Float32Array, y: Float32Array) => x.reduce((s, v, i) => s + v * y[i]!, 0);
    expect(Array.from(a!)).toEqual(Array.from(a2!));
    expect(dot(a!, a!)).toBeCloseTo(1);
    expect(dot(a!, b!)).toBeGreaterThan(dot(a!, c!));
  });
});
