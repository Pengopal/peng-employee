import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vite-plus/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const SKIP = new Set([
  'node_modules',
  '.git',
  'out',
  'dist',
  'e2e-dist',
  'test-results',
  '.wrangler',
  '.claude',
]);

function markdownFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (SKIP.has(e.name)) return [];
    const path = join(dir, e.name);
    if (e.isDirectory()) return markdownFiles(path);
    return e.name.endsWith('.md') ? [path] : [];
  });
}

/** GitHub's own pages for this repository, reached with a relative link (as SECURITY.md does): not files. */
const GITHUB_PAGE = /^(\.\.\/)+(security|issues|pulls|discussions|actions|releases)(\/|$)/;

/** Relative link targets in a Markdown file: `[text](target)` and `<img src="target">`, outside code blocks. */
export function relativeLinks(markdown: string): string[] {
  const text = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const targets = [
    ...[...text.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => m[1]!),
    ...[...text.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]!),
  ];
  return targets.filter((t) => !/^([a-z][a-z0-9+.-]*:|#)/i.test(t) && !GITHUB_PAGE.test(t));
}

/** A link target without its #anchor or :line suffix, URL-decoded. */
export const targetPath = (link: string) =>
  decodeURIComponent(link.replace(/#.*$/, '').replace(/:\d+(-\d+)?$/, ''));

describe('relativeLinks', () => {
  it('finds links and images, skips web links, anchors and code', () => {
    const md = [
      '[a](docs/SETUP.md) [b](https://x.example) [c](#top) [d](../LICENSE "Licence")',
      '<img src="docs/images/logo-card.svg" alt="">',
      '[g](../../security/advisories/new)',
      '`[e](nope.md)`',
      '```\n[f](nope.md)\n```',
    ].join('\n');
    expect(relativeLinks(md)).toEqual(['docs/SETUP.md', '../LICENSE', 'docs/images/logo-card.svg']);
    expect(targetPath('guides/api.md#errors')).toBe('guides/api.md');
    expect(targetPath('src/app.ts:42')).toBe('src/app.ts');
  });
});

describe('Markdown links', () => {
  const files = markdownFiles(root);

  it('finds the docs', () => {
    expect(files.map((f) => relative(root, f).replaceAll('\\', '/'))).toEqual(
      expect.arrayContaining(['README.md', 'AGENTS.md', 'docs/SETUP.md', 'docs/guides/api.md']),
    );
  });

  it('every relative link resolves to a file in the repo', () => {
    const broken = files.flatMap((file) =>
      relativeLinks(readFileSync(file, 'utf8'))
        .filter((link) => targetPath(link) && !existsSync(resolve(dirname(file), targetPath(link))))
        .map((link) => `${relative(root, file)} → ${link}`),
    );
    expect(broken).toEqual([]);
  });
});
