import { cn } from '@/lib/utils.ts';

/** The thin "step 2 of 3" bar at the top of the intake on a phone. The label carries the meaning. */
export function StepProgress({
  step,
  total,
  label,
}: {
  step: number;
  total: number;
  label: string;
}) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={step}
      className="flex gap-1.5"
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn('h-1.5 flex-1 rounded-full', i < step ? 'bg-primary' : 'bg-border')}
        />
      ))}
    </div>
  );
}
