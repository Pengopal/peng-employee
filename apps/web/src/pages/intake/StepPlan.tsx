import { useCallback, useId, useState } from 'react';
import { ListOrdered, Wallet } from 'lucide-react';
import type { Budget, CountryCode, Mode } from '@peng/shared';
import { Segmented } from '@/components/Segmented.tsx';
import { Turnstile } from '@/components/Turnstile.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Label } from '@/components/ui/label.tsx';
import { en } from '@/copy/en.ts';
import { currencySymbol } from '@/format.ts';
import { cn } from '@/lib/utils.ts';
import { ErrorNote } from '@/components/ErrorNote.tsx';
import { StepActions } from './shared.tsx';

const s3 = en.intake.step3;
const MAX_BUDGET = 100_000_000;
const PERIODS = [
  { value: 'month', label: s3.perMonth },
  { value: 'year', label: s3.perYear },
] as const;

export type PlanOptions = { mode: Mode; amountText: string; period: Budget['period'] };

/** "40,000" → 40000; anything that is not a usable amount → null. */
export function parseAmount(text: string): number | null {
  const n = Number(text.replace(/[^\d.]/g, ''));
  return Number.isFinite(n) && n > 0 && n <= MAX_BUDGET ? n : null;
}

function ModeChoice({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  const name = useId();
  const options = [
    { value: 'ranked', title: s3.ranked, hint: s3.rankedHint, icon: ListOrdered },
    { value: 'budget', title: s3.budget, hint: s3.budgetHint, icon: Wallet },
  ] as const;
  return (
    <div role="radiogroup" aria-label={s3.modeLabel} className="grid gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            'grid cursor-pointer content-start gap-1 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring sm:p-5',
            mode === o.value ? 'border-primary bg-secondary/70' : 'hover:bg-muted',
          )}
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={mode === o.value}
            onChange={() => onChange(o.value)}
            className="sr-only"
          />
          <span aria-hidden className="mb-2 flex items-center justify-between">
            <o.icon className="size-5 text-primary" />
            <span
              className={cn(
                'size-4 rounded-full border bg-card',
                mode === o.value && 'border-[5px] border-primary',
              )}
            />
          </span>
          <span className="font-semibold">{o.title}</span>
          <span className="text-sm text-muted-foreground">{o.hint}</span>
        </label>
      ))}
    </div>
  );
}

/**
 * Step 3: a ranked plan or a budget check, the person check, and the submit. While the plan is being made
 * the button reads the current progress message.
 */
export function StepPlanForm({
  country,
  options,
  onOptionsChange,
  onSubmit,
  pending,
  progress,
  error,
  attempt,
}: {
  country: CountryCode;
  options: PlanOptions;
  onOptionsChange: (options: Partial<PlanOptions>) => void;
  onSubmit: (mode: Mode, budget: Budget | undefined, token: string) => void;
  pending: boolean;
  progress: string;
  error: unknown;
  /** Bumped after each failed request so the person check gives a fresh token. */
  attempt: number;
}) {
  const id = useId();
  const { mode, amountText, period } = options;
  const [token, setToken] = useState<{ attempt: number; value: string } | null>(null);
  const [robotFailed, setRobotFailed] = useState(false);

  // Stable handlers: the widget must not be re-rendered into a fresh token on every keystroke.
  const onToken = useCallback(
    (value: string) => {
      setRobotFailed(false);
      setToken((t) => (t?.attempt === attempt && t.value === value ? t : { attempt, value }));
    },
    [attempt],
  );
  const onExpire = useCallback(() => setToken(null), []);
  const onRobotError = useCallback(() => setRobotFailed(true), []);

  const amount = parseAmount(amountText);
  const liveToken = token && token.attempt === attempt ? token.value : null;
  const ready = !pending && liveToken !== null && (mode === 'ranked' || amount !== null);

  function submit() {
    if (!ready || !liveToken) return;
    onSubmit(
      mode,
      mode === 'budget' && amount !== null ? { amount, period } : undefined,
      liveToken,
    );
  }

  return (
    <form
      className="grid gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <ModeChoice mode={mode} onChange={(mode) => onOptionsChange({ mode })} />

      {mode === 'budget' && (
        <div className="flex flex-wrap items-end gap-3 rounded-xl bg-canvas p-4">
          <div className="grid gap-2">
            <Label htmlFor={`${id}-amount`}>{s3.amount}</Label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-muted-foreground"
              >
                {currencySymbol(country)}
              </span>
              <Input
                id={`${id}-amount`}
                inputMode="decimal"
                autoComplete="off"
                value={amountText}
                onChange={(e) => onOptionsChange({ amountText: e.target.value })}
                className="w-44 pl-7"
                data-numeric
              />
            </div>
          </div>
          <Segmented
            label={s3.period}
            options={PERIODS}
            value={period}
            onChange={(period) => onOptionsChange({ period })}
          />
        </div>
      )}

      <div>
        <Turnstile key={attempt} onToken={onToken} onExpire={onExpire} onError={onRobotError} />
        {robotFailed ? (
          <p role="alert" className="text-sm text-destructive">
            {en.errors.robotMissing}
          </p>
        ) : liveToken === null ? (
          <p className="text-[13px] text-muted-foreground">{s3.robotCheck}</p>
        ) : null}
      </div>

      {error && !pending ? <ErrorNote error={error} onRetry={submit} /> : null}

      <StepActions>
        <div aria-live="polite" className="contents">
          <Button type="submit" disabled={!ready}>
            {pending ? progress : s3.submit}
          </Button>
        </div>
      </StepActions>
    </form>
  );
}
