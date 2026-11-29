import { vector, type Db } from '@peng/db';
import { fromBytes } from '@peng/shared';
import { and, eq } from 'drizzle-orm';

export interface VectorHit {
  code: string;
  score: number;
}

/**
 * Brute-force cosine search over a few thousand unit vectors held in memory.
 * `data` is row-major and every row is L2-normalized, so cosine = dot product.
 */
export class VectorIndex {
  constructor(
    private readonly codes: string[],
    private readonly data: Float32Array,
    private readonly dim: number,
  ) {}

  get size(): number {
    return this.codes.length;
  }

  search(query: Float32Array, k: number, exclude?: Set<string>): VectorHit[] {
    if (this.size === 0 || k <= 0) return [];
    if (query.length !== this.dim) {
      throw new Error(`Query dimension ${query.length}, index dimension ${this.dim}`);
    }
    let norm = 0;
    for (const x of query) norm += x * x;
    norm = Math.sqrt(norm) || 1;

    // Keep the best k in a small array sorted by score, highest first.
    const top: VectorHit[] = [];
    for (let i = 0; i < this.codes.length; i++) {
      const code = this.codes[i]!;
      if (exclude?.has(code)) continue;
      let dot = 0;
      const offset = i * this.dim;
      for (let j = 0; j < this.dim; j++) dot += this.data[offset + j]! * query[j]!;
      const score = dot / norm;
      if (top.length === k && score <= top[k - 1]!.score) continue;
      let at = top.length;
      while (at > 0 && top[at - 1]!.score < score) at--;
      top.splice(at, 0, { code, score });
      if (top.length > k) top.pop();
    }
    return top;
  }
}

const cache = new Map<string, Promise<VectorIndex>>();

/** For tests. */
export function clearIndexCache(): void {
  cache.clear();
}

async function load(
  db: Db,
  kind: 'industry' | 'occupation',
  country: string,
): Promise<VectorIndex> {
  const rows = await db
    .select({ code: vector.code, data: vector.data })
    .from(vector)
    .where(and(eq(vector.kind, kind), eq(vector.country, country)));
  if (rows.length === 0) return new VectorIndex([], new Float32Array(0), 0);
  const first = fromBytes(new Uint8Array(rows[0]!.data));
  const dim = first.length;
  const data = new Float32Array(rows.length * dim);
  rows.forEach((r, i) => {
    const v = i === 0 ? first : fromBytes(new Uint8Array(r.data));
    if (v.length !== dim) throw new Error(`Vector ${r.code} has dimension ${v.length}`);
    data.set(v, i * dim);
  });
  return new VectorIndex(
    rows.map((r) => r.code),
    data,
    dim,
  );
}

/**
 * The index for one kind and country, loaded from D1 once per isolate and data version.
 * Industries use country '*'. A failed load is not cached.
 */
export function getIndex(
  db: Db,
  kind: 'industry' | 'occupation',
  country: string,
  version: string,
): Promise<VectorIndex> {
  const key = `${kind}:${country}:${version}`;
  let p = cache.get(key);
  if (!p) {
    p = load(db, kind, country);
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}
