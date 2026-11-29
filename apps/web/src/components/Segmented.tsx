import { useId } from 'react';
import { cn } from '@/lib/utils.ts';

export type SegmentOption<T extends string> = { value: T; label: string };

/**
 * A choice of two or three short options shown side by side (team size, full-time or part-time, ranked or
 * budget). A radio group underneath, so arrow keys and screen readers work as people expect.
 */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  size = 'default',
  className,
}: {
  label: string;
  options: readonly SegmentOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  size?: 'default' | 'sm';
  className?: string;
}) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex gap-0.5 rounded-[11px] border bg-background p-[3px]', className)}
    >
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            'relative grid cursor-pointer place-items-center rounded-md px-3.5 text-sm text-foreground transition-colors has-[:checked]:bg-secondary has-[:checked]:font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring',
            size === 'sm' ? 'h-8 px-2.5 text-[13px]' : 'h-10',
          )}
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="sr-only"
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}
