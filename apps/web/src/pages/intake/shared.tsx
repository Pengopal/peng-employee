import { forwardRef, type ReactNode } from 'react';
import { COUNTRY_CODES, type CountryCode } from '@peng/shared';
import { cn } from '@/lib/utils.ts';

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

/**
 * One numbered step of the intake. On a desktop the steps stack and open as you go; on a phone only the
 * current one shows.
 */
export const StepSection = forwardRef<
  HTMLHeadingElement,
  {
    n: number;
    title: string;
    state: 'current' | 'done' | 'locked';
    children?: ReactNode;
  }
>(function StepSection({ n, title, state, children }, ref) {
  const headingId = `intake-step-${n}`;
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'grid gap-5 border-t py-7 first:border-t-0',
        state !== 'current' && 'max-sm:hidden',
      )}
    >
      <h2
        id={headingId}
        ref={ref}
        tabIndex={-1}
        className={cn(
          'flex items-center gap-3 text-lg font-semibold tracking-[-0.01em] outline-none',
          state === 'locked' && 'text-muted-foreground',
        )}
      >
        <span
          aria-hidden
          className={cn(
            'grid size-7 place-items-center rounded-full text-[13px] font-semibold',
            state === 'locked' ? 'bg-muted text-muted-foreground' : 'bg-secondary text-foreground',
          )}
        >
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
});

/** On a phone the main action of a step stays pinned to the bottom of the screen. */
export function StepActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 max-sm:sticky max-sm:bottom-0 max-sm:-mx-4 max-sm:border-t max-sm:bg-background max-sm:px-4 max-sm:py-3 [&_button]:max-sm:w-full">
      {children}
    </div>
  );
}
