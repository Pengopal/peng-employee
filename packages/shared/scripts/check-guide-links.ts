/**
 * Open every tool and source link in the guide files named (or all of them) and report its HTTP status.
 *
 *   vpx packages/shared/scripts/check-guide-links.ts [files…]
 *
 * Review sites (G2, Capterra, Trustpilot) often refuse scripts with 403; those are reported as "blocked", not
 * broken, and are checked by hand in a browser.
 */
import { readdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Guide } from '../src/guides/schema.ts';

const libDir = resolve(import.meta.dirname, '../src/guides/library');
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => resolve(f))
  : readdirSync(libDir)
      .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
      .map((f) => resolve(libDir, f));

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
/** Sites that refuse scripts. A "blocked" link is checked by hand (search results or a browser), not assumed broken. */
const BOT_WALLED =
  /(^|\.)(g2\.com|capterra\.[a-z.]+|canva\.com|trustpilot\.com|reddit\.com|claude\.ai|facebook\.com|instagram\.com|whatsapp\.com)$/;
const seen = new Map<string, string>();

async function status(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: { 'user-agent': UA, accept: 'text/html,*/*' },
      signal: AbortSignal.timeout(20_000),
    });
    const html = res.ok ? (await res.text()).slice(0, 200_000) : (await res.body?.cancel(), '');
    const title =
      /<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1]?.trim().replace(/\s+/g, ' ') ?? '';
    const host = new URL(url).hostname;
    if ((res.status === 403 || res.status === 429 || res.status === 400) && BOT_WALLED.test(host)) {
      return `blocked ${res.status}`;
    }
    return res.ok ? `ok ${res.status} "${title.slice(0, 70)}"` : `BROKEN ${res.status}`;
  } catch (e) {
    return `BROKEN ${(e as Error).name}`;
  }
}

let broken = 0;
// `check-guide-links.ts https://a https://b` checks those URLs before they go into a guide.
const loose = process.argv.slice(2).filter((a) => a.startsWith('https://'));
for (const url of loose) {
  const s = await status(url);
  if (s.startsWith('BROKEN')) broken++;
  console.log(`${url}\n    ${s}`);
}
for (const file of loose.length ? [] : files) {
  const g = ((await import(pathToFileURL(file).href)) as { default: Guide }).default;
  for (const url of [...g.tools.map((t) => t.url), ...g.sources.map((s) => s.url)]) {
    const s = seen.get(url) ?? (await status(url));
    seen.set(url, s);
    if (s.startsWith('BROKEN')) broken++;
    console.log(`${basename(file, '.ts')}  ${url}\n    ${s}`);
  }
}
console.log(`${broken} broken`);
process.exitCode = broken ? 1 : 0;
