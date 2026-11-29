import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vite-plus/test';
import { scanBundle } from './scan-bundle.ts';

const dirs: string[] = [];
function site(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'scan-bundle-'));
  dirs.push(dir);
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(join(dir, name, '..'), { recursive: true });
    writeFileSync(join(dir, name), body);
  }
  return dir;
}
afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

// Built at runtime so this file never holds a whole fake key (gitleaks scans the repo too).
const fake = (prefix: string, n: number) =>
  prefix + 'A1b2C3d4E5'.repeat(Math.ceil(n / 10)).slice(0, n);

describe('scanBundle', () => {
  it('scanBundle flags a planted gsk_ key and passes a clean dir', () => {
    const dirty = site({
      'assets/index.js': `const k="${fake('gsk_', 24)}";`,
      'index.html': '<p>hi</p>',
    });
    expect(scanBundle(dirty)).toEqual(['assets/index.js']);
    expect(
      scanBundle(site({ 'assets/index.js': 'const ok = "gsk_short";', 'index.html': '<p>ok</p>' })),
    ).toEqual([]);
  });

  it('flags Google, OpenRouter, OpenAI-style keys and PEM blocks, in nested files', () => {
    const dir = site({
      'a.js': fake('AIza', 35),
      'b/c.js.map': fake('sk-or-', 24),
      'd.css': fake('sk-', 40),
      'e.txt': '-----BEGIN PRIVATE KEY-----',
    });
    expect(scanBundle(dir)).toEqual(['a.js', 'b/c.js.map', 'd.css', 'e.txt']);
  });
});
