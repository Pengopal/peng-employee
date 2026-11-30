import { describe, expect, it } from 'vite-plus/test';
import { pickGuides, sanitizeGuides } from './guides.ts';

const known = new Set(['a', 'b', 'c', 'd', 'e', 'f']);
const g = (slug: string, why = 'It helps you answer customers faster.') => ({ slug, why });

describe('sanitizeGuides', () => {
  it('keeps known slugs once, at most 5', () => {
    const out = sanitizeGuides(
      [g('nope'), g('a'), g('a'), g('b'), g('c'), g('d'), g('e'), g('f')],
      known,
    );
    expect(out.map((x) => x.slug)).toEqual(['a', 'b', 'c', 'd', 'e']);
  });
  it('nulls a why with numbers', () =>
    expect(sanitizeGuides([g('a', 'Saves you 5 hours')], known)[0]!.why).toBeNull());
  it('nulls a why with a link', () =>
    expect(sanitizeGuides([g('a', 'See example.com')], known)[0]!.why).toBeNull());
  it('nulls an empty or very long why', () => {
    expect(sanitizeGuides([g('a', '  ')], known)[0]!.why).toBeNull();
    expect(sanitizeGuides([g('a', 'x'.repeat(301))], known)[0]!.why).toBeNull();
  });
  it('keeps a plain why, trimmed', () =>
    expect(sanitizeGuides([g('a', ' Good for a busy counter. ')], known)[0]!.why).toBe(
      'Good for a busy counter.',
    ));
});

describe('pickGuides', () => {
  it('fills from the fallback up to 3 with why null', () =>
    expect(pickGuides([], ['a', 'b', 'c', 'd'])).toEqual([
      { slug: 'a', why: null },
      { slug: 'b', why: null },
      { slug: 'c', why: null },
    ]));
  it('tops up without repeating a picked slug', () =>
    expect(pickGuides([{ slug: 'b', why: 'x' }], ['a', 'b', 'c']).map((x) => x.slug)).toEqual([
      'b',
      'a',
      'c',
    ]));
  it('returns 3 or more picked guides unchanged', () => {
    const picked = ['a', 'b', 'c', 'd'].map((slug) => ({ slug, why: 'Fits.' }));
    expect(pickGuides(picked, ['e', 'f'])).toEqual(picked);
  });
});
