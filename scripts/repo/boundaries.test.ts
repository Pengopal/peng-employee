import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vite-plus/test';

const root = join(import.meta.dirname, '..', '..');

/** Which internal packages each workspace package may depend on (spec §9.1). */
export const ALLOWED: Record<string, string[]> = {
  '@peng/shared': [],
  '@peng/db': [],
  '@peng/api': ['@peng/shared', '@peng/db'],
  '@peng/web': ['@peng/shared'],
  '@peng/scripts': ['@peng/shared', '@peng/db'],
};

const PACKAGE_DIRS = ['packages/shared', 'packages/db', 'apps/api', 'apps/web', 'scripts'];

type Manifest = {
  name: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
};

export function internalDeps(manifest: Manifest): string[] {
  return Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }).filter((d) =>
    d.startsWith('@peng/'),
  );
}

export function boundaryViolations(manifests: Manifest[]): string[] {
  return manifests.flatMap((m) => {
    const allowed = ALLOWED[m.name];
    if (!allowed) return [`${m.name}: unknown workspace package`];
    return internalDeps(m)
      .filter((d) => !allowed.includes(d))
      .map((d) => `${m.name} must not depend on ${d}`);
  });
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    if (entry === 'node_modules' || entry === 'dist') return [];
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry) ? [path] : [];
  });
}

/** Imports in web source that reach server-only code. */
export function forbiddenWebImports(files: { path: string; text: string }[]): string[] {
  const bad = /from\s+['"](@peng\/db|@peng\/api|[./]+.*apps\/api)/;
  return files.filter((f) => bad.test(f.text)).map((f) => f.path);
}

describe('package boundaries', () => {
  const manifests = PACKAGE_DIRS.map(
    (d) => JSON.parse(readFileSync(join(root, d, 'package.json'), 'utf8')) as Manifest,
  );

  it('every workspace package only depends on what it is allowed to', () => {
    expect(boundaryViolations(manifests)).toEqual([]);
  });

  it('detects a forbidden dependency', () => {
    const bad: Manifest = { name: '@peng/shared', dependencies: { '@peng/db': 'workspace:*' } };
    expect(boundaryViolations([bad])).toEqual(['@peng/shared must not depend on @peng/db']);
  });

  it('web source never imports database or API code', () => {
    const files = sourceFiles(join(root, 'apps/web/src')).map((path) => ({
      path: relative(root, path),
      text: readFileSync(path, 'utf8'),
    }));
    expect(forbiddenWebImports(files)).toEqual([]);
  });

  it('detects a web file importing the database package', () => {
    expect(forbiddenWebImports([{ path: 'x.ts', text: "import { db } from '@peng/db';" }])).toEqual(
      ['x.ts'],
    );
  });
});
