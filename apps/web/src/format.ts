import { COUNTRIES, type CountryCode } from '@peng/shared';
import { en } from './copy/en.ts';

const cache = new Map<string, Intl.NumberFormat>();
function money(country: CountryCode, digits: 0 | 2): Intl.NumberFormat {
  const key = `${country}:${digits}`;
  let f = cache.get(key);
  if (!f) {
    const { locale, currency } = COUNTRIES[country];
    f = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    cache.set(key, f);
  }
  return f;
}

/** A yearly or monthly amount in the country's currency, whole units: `formatMoney(1234, 'GB')` → "£1,234". */
export function formatMoney(amount: number, country: CountryCode): string {
  return money(country, 0).format(amount);
}

/** A published wage: hourly with cents ("$19.00/hr"), annual in whole units ("$45,000/yr"). */
export function formatWage(value: number, isAnnual: boolean, country: CountryCode): string {
  return isAnnual
    ? `${money(country, 0).format(value)}${en.units.perYear}`
    : `${money(country, 2).format(value)}${en.units.perHour}`;
}

/** The country's currency sign on its own ("$", "£"), for the prefix on a money field. */
export function currencySymbol(country: CountryCode): string {
  return (
    money(country, 0)
      .formatToParts(0)
      .find((p) => p.type === 'currency')?.value ?? ''
  );
}
