// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

const text = readFileSync(new URL('./public/_headers', import.meta.url), 'utf8');

/** Parses Cloudflare's _headers format: a path line, then indented "Name: value" lines. */
function blocks(): Map<string, Map<string, string>> {
  const out = new Map<string, Map<string, string>>();
  let current: Map<string, string> | undefined;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      current = new Map();
      out.set(line.trim(), current);
    } else if (current) {
      const i = line.indexOf(':');
      current.set(line.slice(0, i).trim().toLowerCase(), line.slice(i + 1).trim());
    }
  }
  return out;
}

describe('_headers', () => {
  const all = blocks().get('/*');
  const csp = all?.get('content-security-policy') ?? '';

  it('_headers contains CSP with frame-ancestors none and no unsafe-eval', () => {
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("base-uri 'none'");
    expect(csp).toContain("connect-src 'self'");
    expect(csp).toContain("script-src 'self' https://challenges.cloudflare.com");
    expect(csp).not.toContain('unsafe-eval');
    expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);
  });

  it('sets the other security headers for every path', () => {
    expect(all?.get('strict-transport-security')).toBe('max-age=31536000; includeSubDomains');
    expect(all?.get('x-content-type-options')).toBe('nosniff');
    expect(all?.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
    expect(all?.get('permissions-policy')).toBe('camera=(), microphone=(), geolocation=()');
  });

  it('keeps saved plans out of search engines', () => {
    expect(blocks().get('/plan/*')?.get('x-robots-tag')).toBe('noindex');
  });
});
