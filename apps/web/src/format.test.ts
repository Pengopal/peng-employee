import { describe, expect, it } from 'vite-plus/test';
import { currencySymbol, formatMoney, formatWage } from './format.ts';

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
