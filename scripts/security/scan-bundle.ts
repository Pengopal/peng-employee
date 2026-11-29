/**
 * Fails the build if the built site contains anything shaped like an API key or a private key.
 *
 *   node scripts/security/scan-bundle.ts apps/web/dist
 *
 * Prints only file names, never the matched text.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

export const KEY_PATTERNS: readonly RegExp[] = [
  /gsk_[A-Za-z0-9]{20,}/, // Groq
  /AIza[0-9A-Za-z_-]{30,}/, // Google (Gemini)
  /sk-or-[A-Za-z0-9-]{20,}/, // OpenRouter
  /sk-[A-Za-z0-9]{32,}/, // OpenAI-style
  /-----BEGIN/, // PEM private keys and certificates
];

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.isFile() ? [join(dir, e.name)] : [],
  );
}

/** Files under `dir` (relative, with forward slashes, sorted) that match any key pattern. */
export function scanBundle(dir: string): string[] {
  return walk(dir)
    .filter((file) => {
      // latin1 reads any byte, so binary files are scanned too without decoding errors.
      const text = readFileSync(file, 'latin1');
      return KEY_PATTERNS.some((p) => p.test(text));
    })
    .map((file) => relative(dir, file).split(sep).join('/'))
    .sort();
}

const isMain =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const args = process.argv.slice(2).filter((a) => a !== '--');
  const dir = args[0];
  if (!dir) {
    console.error('usage: node scripts/security/scan-bundle.ts <built site folder>');
    process.exit(2);
  }
  const hits = scanBundle(dir);
  if (hits.length > 0) {
    console.error(`Possible secrets in the built site (${hits.length} file(s)):`);
    for (const h of hits) console.error(`  ${h}`);
    process.exit(1);
  }
  console.log(`scan-bundle: no key patterns in ${dir}`);
}
