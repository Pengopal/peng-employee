import { describe, expect, it, vi } from 'vite-plus/test';
import { rateLimiter } from './rate-limit.ts';
import { verifyTurnstile } from './turnstile.ts';

const json =
  (body: unknown, status = 200) =>
  async () =>
    new Response(JSON.stringify(body), { status });

describe('verifyTurnstile', () => {
  it('true when Cloudflare says success, posting secret, token and IP', async () => {
    const f = vi.fn(json({ success: true }));
    expect(await verifyTurnstile('sec', f as unknown as typeof fetch)('tok', '203.0.113.9')).toBe(
      true,
    );
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    const form = init.body as FormData;
    expect([form.get('secret'), form.get('response'), form.get('remoteip')]).toEqual([
      'sec',
      'tok',
      '203.0.113.9',
    ]);
  });
  it('false when Cloudflare says no', async () =>
    expect(
      await verifyTurnstile('s', json({ success: false }) as unknown as typeof fetch)('t', 'ip'),
    ).toBe(false));
  it('false on network error', async () => {
    const reject = async () => {
      throw new Error('offline');
    };
    expect(await verifyTurnstile('s', reject as unknown as typeof fetch)('t', 'ip')).toBe(false);
  });
  it('false on a non-200 or odd body', async () => {
    expect(await verifyTurnstile('s', json({}, 500) as unknown as typeof fetch)('t', 'ip')).toBe(
      false,
    );
    expect(
      await verifyTurnstile('s', json({ success: 'yes' }) as unknown as typeof fetch)('t', 'ip'),
    ).toBe(false);
  });
  it('false without a secret, without calling out', async () => {
    const f = vi.fn(json({ success: true }));
    expect(await verifyTurnstile(undefined, f as unknown as typeof fetch)('t', 'ip')).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
});

describe('rateLimiter', () => {
  it('keys by IP and follows the binding', async () => {
    const limit = vi.fn(async () => ({ success: false }));
    expect(await rateLimiter({ limit })('203.0.113.9')).toBe(false);
    expect(limit).toHaveBeenCalledWith({ key: 'plan:203.0.113.9' });
  });
  it('allows when the binding fails or is missing', async () => {
    const limit = vi.fn(async () => {
      throw new Error('x');
    });
    expect(await rateLimiter({ limit })('ip')).toBe(true);
    expect(await rateLimiter(undefined)('ip')).toBe(true);
  });
});
