import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vite-plus/test';
import { dailyCapFrom, embedderFrom } from './worker.ts';

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf8');
const SECRET_PATTERNS =
  /gsk_[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{20,}|sk-or-[A-Za-z0-9-]{10,}|0x4AAA[0-9A-Za-z_-]{10,}/;

describe('worker config', () => {
  it('wrangler.jsonc contains no secret values', () => {
    const cfg = read('../wrangler.jsonc');
    expect(cfg).not.toMatch(SECRET_PATTERNS);
    for (const name of ['GROQ_API_KEY', 'GEMINI_API_KEY', 'OPENROUTER_API_KEY', 'TURNSTILE_SECRET'])
      expect(cfg).not.toMatch(new RegExp(`"${name}"\\s*:`));
  });
  it('.dev.vars.example has placeholders only', () => {
    const lines = read('../.dev.vars.example')
      .split('\n')
      .filter((l) => l && !l.startsWith('#'));
    expect(lines.length).toBe(4);
    for (const l of lines) expect(l).toMatch(/^[A-Z_]+=replace-me$/);
  });
  it('LLM_DAILY_CAP falls back to 800 when missing or bad', () => {
    expect(dailyCapFrom('50')).toBe(50);
    expect(dailyCapFrom(undefined)).toBe(800);
    expect(dailyCapFrom('lots')).toBe(800);
    expect(dailyCapFrom('-1')).toBe(800);
  });
});

describe('embedderFrom', () => {
  it('uses Workers AI unless EMBEDDINGS is fake', () => {
    expect(embedderFrom({ AI: { run: async () => ({}) } }).model).toBe('@cf/baai/bge-m3');
    expect(embedderFrom({ EMBEDDINGS: 'fake' }).model).toBe('fake');
    expect(() => embedderFrom({})).toThrow(/AI binding/);
  });
  it('fake embeddings are configured only in the offline environment', () => {
    const cfg = read('../wrangler.jsonc');
    const top = cfg.slice(0, cfg.indexOf('"env"'));
    expect(top).not.toMatch(/EMBEDDINGS/);
    expect(top).toMatch(/"ai":\s*\{\s*"binding":\s*"AI"/);
  });
});
