import type { ReactNode } from 'react';
import { COUNTRY_CODES, type CountryCode } from '@peng/shared';

export const TOTAL_STEPS = 3;

/** The first supported country named by the browser's language list (en-GB → GB, en-UK → GB), else Canada. */
export function defaultCountry(languages: readonly string[]): CountryCode {
  for (const lang of languages) {
    let region = lang.split(/[-_]/)[1]?.toUpperCase();
    if (region === 'UK') region = 'GB';
    const hit = COUNTRY_CODES.find((c) => c === region);
    if (hit) return hit;
  }
  return 'CA';
}

/** On a phone the main action of a step stays pinned to the bottom of the screen. */
export function StepActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t bg-card pt-5 max-sm:sticky max-sm:bottom-0 max-sm:z-10 max-sm:py-3 sm:justify-end [&_button]:max-sm:w-full">
      {children}
    </div>
  );
}
