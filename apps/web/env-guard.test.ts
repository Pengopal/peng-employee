// @vitest-environment node
import { describe, expect, it } from 'vite-plus/test';
import { assertClientEnv } from './env-guard.ts';

describe('assertClientEnv (used by vite.config.ts)', () => {
  it('vite config refuses VITE_GROQ_API_KEY', () => {
    expect(() => assertClientEnv({ VITE_GROQ_API_KEY: 'x' })).toThrow(/VITE_GROQ_API_KEY/);
  });

  it('never prints the value of the refused variable', () => {
    expect(() => assertClientEnv({ VITE_SECRET: 'gsk_do_not_print' })).toThrow(
      expect.not.objectContaining({ message: expect.stringContaining('gsk_do_not_print') }),
    );
  });

  it('allows the Turnstile site key and non-VITE variables', () => {
    expect(() =>
      assertClientEnv({
        VITE_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
        GROQ_API_KEY: 'x',
        PATH: '/bin',
      }),
    ).not.toThrow();
  });
});
