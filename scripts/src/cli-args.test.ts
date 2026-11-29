import { describe, expect, it } from 'vite-plus/test';
import { cliArgs } from './cli-args.ts';

describe('cliArgs', () => {
  it('drops the leading -- that `vp run <task> -- …` passes through', () => {
    expect(cliArgs(['node', 'cli.ts', '--', '--kind', 'industry'])).toEqual(['--kind', 'industry']);
  });

  it('leaves arguments alone when there is no separator', () => {
    expect(cliArgs(['node', 'cli.ts', '--kind', 'industry'])).toEqual(['--kind', 'industry']);
  });

  it('only drops the first separator', () => {
    expect(cliArgs(['node', 'cli.ts', '--', '--out', '--'])).toEqual(['--out', '--']);
  });
});
