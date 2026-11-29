import { COUNTRIES, type CountryCode, type WageInfo } from '@peng/shared';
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

/**
 * The wage line on a role card. All three published → "$17.00 – $19.00 – $25.70 /hr" with the
 * "low · median · high" caption; otherwise the single middle figure ("$19.00/hr") and which one it is.
 */
export function formatWageLine(
  wage: Pick<WageInfo, 'low' | 'median' | 'high' | 'average' | 'isAnnual'>,
  country: CountryCode,
): { text: string; caption: string } | null {
  const unit = wage.isAnnual ? en.units.perYear : en.units.perHour;
  const fmt = money(country, wage.isAnnual ? 0 : 2);
  const { low, median, high } = wage;
  if (low !== null && median !== null && high !== null) {
    return {
      text: `${fmt.format(low)} – ${fmt.format(median)} – ${fmt.format(high)} ${unit}`,
      caption: en.plan.wageRange,
    };
  }
  const mid = median ?? wage.average;
  if (mid === null) return null;
  return {
    text: formatWage(mid, wage.isAnnual, country),
    caption: median !== null ? en.plan.wageMedian : en.plan.wageAverage,
  };
}
