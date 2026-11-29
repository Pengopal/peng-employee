import { useId } from 'react';
import { en } from '@/copy/en.ts';
import { cn } from '@/lib/utils.ts';

/**
 * The "First seat" mark: three navy seats filled and the fourth, top left, taken by a person painted in the
 * Pengopal opal mosaic. The same recipe as the other Pengopal apps: a simple navy shape, its meaning in opal.
 */
export function LogoMark({ className }: { className?: string }) {
  const opal = `${useId()}-opal`;
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('size-6 shrink-0', className)}>
      <defs>
        <pattern id={opal} patternUnits="userSpaceOnUse" width="96" height="32">
          <image
            href="/brand/opal-mosaic.webp"
            width="96"
            height="32"
            preserveAspectRatio="xMinYMin slice"
          />
        </pattern>
      </defs>
      <g fill="var(--ink)">
        <rect x="17.5" y="0.5" width="14" height="14" rx="3.5" />
        <rect x="0.5" y="17.5" width="14" height="14" rx="3.5" />
        <rect x="17.5" y="17.5" width="14" height="14" rx="3.5" />
      </g>
      <g fill={`url(#${opal})`} style={{ filter: 'var(--opal-mosaic-dim)' }}>
        <circle cx="7.5" cy="5" r="3.6" />
        <path d="M1.2 14.5c0-3.9 2.8-6.3 6.3-6.3s6.3 2.4 6.3 6.3z" />
      </g>
    </svg>
  );
}

/** The mark with its wordmark: "Peng" in ink, "Employee" in the opal mosaic. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={en.app.name}
      className={cn('inline-flex items-center gap-2.5 text-foreground', className)}
    >
      <LogoMark />
      <span aria-hidden className="text-[19px] font-medium tracking-[-0.02em]">
        {en.app.namePrefix}
        <span className="opal-text">{en.app.nameSuffix}</span>
      </span>
    </span>
  );
}
