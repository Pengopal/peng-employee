import { vector } from '@peng/db';
import { createTestDb, type TestDb } from '@peng/db/test';
import { toBytes } from '@peng/shared';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { clearIndexCache, getIndex, VectorIndex } from './index.ts';

const f32 = (xs: number[]) => new Float32Array(xs);
const indexOf = (m: Record<string, number[]>) => {
  const codes = Object.keys(m);
  const dim = m[codes[0]!]!.length;
  const data = new Float32Array(codes.length * dim);
  codes.forEach((c, i) => {
    const v = m[c]!;
    const norm = Math.hypot(...v);
    v.forEach((x, j) => (data[i * dim + j] = x / norm));
  });
  return new VectorIndex(codes, data, dim);
};

describe('VectorIndex', () => {
  it('returns nearest first with cosine scores in [-1,1]', () => {
    const ix = indexOf({ a: [1, 0], b: [0.8, 0.6], c: [0, 1] });
    expect(ix.search(f32([1, 0]), 2)).toEqual([
      { code: 'a', score: 1 },
      { code: 'b', score: expect.closeTo(0.8) },
    ]);
  });
  it('normalizes the query', () => {
    expect(indexOf({ a: [1, 0] }).search(f32([5, 0]), 1)[0]!.score).toBeCloseTo(1);
  });
  it('exclude removes codes', () => {
    const ix = indexOf({ a: [1, 0], b: [0.9, 0.1] });
    expect(ix.search(f32([1, 0]), 1, new Set(['a']))[0]!.code).toBe('b');
  });
  it('k larger than the index returns everything, sorted', () => {
    const res = indexOf({ a: [0, 1], b: [1, 0], c: [1, 1] }).search(f32([1, 0]), 10);
    expect(res.map((r) => r.code)).toEqual(['b', 'c', 'a']);
  });
  it('rejects a query of the wrong dimension', () => {
    expect(() => indexOf({ a: [1, 0] }).search(f32([1, 0, 0]), 1)).toThrow(/dimension/);
  });
});

describe('getIndex', () => {
  let db: TestDb;
  beforeEach(async () => {
    clearIndexCache();
    db = await createTestDb();
    await db.insert(vector).values([
      { kind: 'occupation', country: 'CA', code: 'x', data: Buffer.from(toBytes(f32([0.6, 0.8]))) },
      { kind: 'occupation', country: 'CA', code: 'y', data: Buffer.from(toBytes(f32([1, 0]))) },
      { kind: 'occupation', country: 'US', code: 'z', data: Buffer.from(toBytes(f32([0, 1]))) },
    ]);
  });

  it('loads only that kind and country', async () => {
    const ix = await getIndex(db, 'occupation', 'CA', 'v');
    expect(ix.size).toBe(2);
    expect(ix.search(f32([0, 1]), 1)[0]!.code).toBe('x');
  });
  it('loads once per version', async () => {
    const spy = vi.spyOn(db, 'select');
    await getIndex(db, 'occupation', 'CA', 'v');
    await getIndex(db, 'occupation', 'CA', 'v');
    expect(spy).toHaveBeenCalledTimes(1);
    await getIndex(db, 'occupation', 'CA', 'v2');
    expect(spy).toHaveBeenCalledTimes(2);
  });
  it('an empty index searches to nothing', async () => {
    const ix = await getIndex(db, 'industry', '*', 'v');
    expect(ix.search(f32([1, 0]), 3)).toEqual([]);
  });
});
