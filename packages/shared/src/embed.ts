/**
 * Embeddings shared by the Worker (query side, via the AI binding) and the import scripts
 * (document side, via the REST API). Both must use the same model.
 */
export const EMBEDDING_MODEL = '@cf/baai/bge-m3';
export const EMBEDDING_DIM = 1024;

export interface Embedder {
  model: string;
  /** One unit-length vector per text, in order. */
  embed(texts: string[]): Promise<Float32Array[]>;
}

/** Join parts as sentences without doubling full stops. */
const sentences = (parts: string[]) =>
  parts
    .map((p) => p.trim().replace(/\.+$/, ''))
    .filter(Boolean)
    .join('. ');

export function occupationText(o: {
  title: string;
  exampleTitles: string[];
  definition: string;
  duties: string;
}): string {
  const duties = o.duties.split('\n').filter(Boolean).join('; ');
  return sentences([o.title, o.exampleTitles.join(', '), o.definition, duties]);
}

export function industryText(i: { title: string; definition: string; examples: string[] }): string {
  return sentences([i.title, i.definition, i.examples.join('; ')]);
}

export function l2Normalize(v: Float32Array): Float32Array {
  let sum = 0;
  for (const x of v) sum += x * x;
  const norm = Math.sqrt(sum) || 1;
  return v.map((x) => x / norm);
}

/** Float32 vector → little-endian bytes (the `vector.data` blob format). */
export function toBytes(v: Float32Array): Uint8Array {
  const bytes = new Uint8Array(v.length * 4);
  const view = new DataView(bytes.buffer);
  v.forEach((x, i) => view.setFloat32(i * 4, x, true));
  return bytes;
}

/** Little-endian bytes → Float32 vector. */
export function fromBytes(bytes: Uint8Array): Float32Array {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const out = new Float32Array(bytes.byteLength / 4);
  for (let i = 0; i < out.length; i++) out[i] = view.getFloat32(i * 4, true);
  return out;
}

const isVectors = (x: unknown): x is number[][] =>
  Array.isArray(x) && x.every((v) => Array.isArray(v) && v.every((n) => typeof n === 'number'));

/**
 * Read a bge-m3 response. The REST API wraps it in `result`; the binding returns it bare.
 * Vectors are in `data` (documented example) or `response` (some runtimes). Returns unit vectors.
 */
export function parseEmbeddingResponse(json: unknown, dim: number = EMBEDDING_DIM): Float32Array[] {
  const body = (json as { result?: unknown })?.result ?? json;
  const b = body as { data?: unknown; response?: unknown };
  const vectors = isVectors(b?.data) ? b.data : isVectors(b?.response) ? b.response : null;
  if (!vectors) throw new Error('Embedding response had no vectors');
  return vectors.map((v) => {
    if (v.length !== dim) throw new Error(`Embedding dimension ${v.length}, expected ${dim}`);
    return l2Normalize(Float32Array.from(v));
  });
}

/**
 * Workers AI over REST, for the import scripts. The token is sent only in the Authorization header
 * and never appears in errors; provider error bodies are not read.
 */
export function restEmbedder(
  accountId: string,
  token: string,
  fetchFn: typeof fetch = fetch,
): Embedder {
  const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${EMBEDDING_MODEL}`;
  return {
    model: EMBEDDING_MODEL,
    async embed(texts) {
      if (texts.length === 0) return [];
      const res = await fetchFn(url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: texts }),
      });
      if (!res.ok) throw new Error(`Embedding request failed (HTTP ${res.status})`);
      const out = parseEmbeddingResponse(await res.json());
      if (out.length !== texts.length) throw new Error('Embedding response count mismatch');
      return out;
    },
  };
}

function hash32(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Deterministic bag-of-words vectors for tests and offline local runs. Not semantic. */
export function fakeEmbedder(dim: number = EMBEDDING_DIM): Embedder {
  return {
    model: 'fake',
    async embed(texts) {
      return texts.map((t) => {
        const v = new Float32Array(dim);
        for (const word of t
          .toLowerCase()
          .split(/[^\p{L}\p{N}]+/u)
          .filter(Boolean)) {
          const h = hash32(word);
          v[h % dim]! += h & 1 ? 1 : -1;
        }
        return l2Normalize(v);
      });
    },
  };
}
