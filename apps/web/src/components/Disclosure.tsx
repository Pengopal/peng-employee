import type { ReactNode } from 'react';
import { ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils.ts';

/**
 * A "show more" row ("What they do", "Details"). Native <details>, so it works with the keyboard, opens for
 * find-in-page, and the print stylesheet can open every one.
 */
export function Disclosure({
  summary,
  children,
  className,
}: {
  summary: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={cn('group', className)}>
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon
          aria-hidden
          className="size-4 transition-transform group-open:rotate-90"
        />
        {summary}
      </summary>
      <div className="mt-2 pl-5 text-sm">{children}</div>
    </details>
  );
}
