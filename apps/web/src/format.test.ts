import { describe, expect, it } from 'vite-plus/test';
import { currencySymbol, formatMoney, formatWage, formatWageLine } from './format.ts';

describe('formatMoney', () => {
  it('GB → £ with no pence', () => expect(formatMoney(1234, 'GB')).toBe('£1,234'));
  it('CA → $ with no cents, rounded', () => expect(formatMoney(36548.4, 'CA')).toBe('$36,548'));
  it('US → $', () => expect(formatMoney(52000, 'US')).toBe('$52,000'));
});

describe('formatWage', () => {
  it('hourly CA → "$19.00/hr"', () => expect(formatWage(19, false, 'CA')).toBe('$19.00/hr'));
  it('hourly GB keeps pence', () => expect(formatWage(12.5, false, 'GB')).toBe('£12.50/hr'));
  it('annual US → "$45,000/yr"', () => expect(formatWage(45000, true, 'US')).toBe('$45,000/yr'));
});

describe('currencySymbol', () => {
  it('gives the narrow sign for each country', () => {
    expect(currencySymbol('CA')).toBe('$');
    expect(currencySymbol('US')).toBe('$');
    expect(currencySymbol('GB')).toBe('£');
  });
});

describe('formatWageLine', () => {
  const w = { low: 17, median: 19, high: 25.7, average: null, isAnnual: false };
  it('all three → range with caption', () =>
    expect(formatWageLine(w, 'CA')).toEqual({
      text: '$17.00 – $19.00 – $25.70 /hr',
      caption: 'low · median · high',
    }));
  it('annual in whole units', () =>
    expect(
      formatWageLine({ ...w, low: 30000, median: 40000, high: 60000, isAnnual: true }, 'GB')!.text,
    ).toBe('£30,000 – £40,000 – £60,000 /yr'));
  it('missing ends → the median alone', () =>
    expect(formatWageLine({ ...w, high: null }, 'US')).toEqual({
      text: '$19.00/hr',
      caption: 'median',
    }));
  it('no median → the average', () =>
    expect(formatWageLine({ ...w, median: null, average: 20 }, 'US')).toEqual({
      text: '$20.00/hr',
      caption: 'average',
    }));
  it('nothing → null', () =>
    expect(
      formatWageLine({ low: null, median: null, high: null, average: null, isAnnual: false }, 'US'),
    ).toBeNull());
});
