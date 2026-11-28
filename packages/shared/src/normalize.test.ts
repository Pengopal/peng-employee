import { describe, expect, it } from 'vite-plus/test';
import { normalizeText, sha256Hex } from './normalize.ts';

describe('normalizeText', () => {
  it('lowercases, strips accents and punctuation, collapses spaces', () => {
    expect(normalizeText('  Montréal, QC! ')).toBe('montreal qc');
  });
  it('treats differently spaced and punctuated text as the same', () => {
    expect(normalizeText('A  Bakery & cafe!')).toBe(normalizeText('a bakery cafe'));
  });
});

describe('sha256Hex', () => {
  it('hashes to 64 lowercase hex characters', async () => {
    expect(await sha256Hex('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
  });
});
