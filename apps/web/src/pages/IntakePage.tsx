import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Check, LockKeyhole } from 'lucide-react';
import type {
  Budget,
  IndustryMatchResponse,
  IndustryOption,
  Mode,
  PlanRequest,
} from '@peng/shared';
import { api } from '@/api/client.ts';
import { placeLabel } from '@/components/PlaceSearch.tsx';
import { Shell } from '@/components/Shell.tsx';
import { StepProgress } from '@/components/StepProgress.tsx';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';
import { cn } from '@/lib/utils.ts';
import { type About, StepAboutForm } from './intake/StepAbout.tsx';
import { StepIndustryChoice } from './intake/StepIndustry.tsx';
import { StepPlanForm, type PlanOptions } from './intake/StepPlan.tsx';
import { defaultCountry, TOTAL_STEPS } from './intake/shared.tsx';

const PROGRESS_STEP_MS = 2500;

/** Steps through the progress messages while a plan is being made, stopping on the last. */
function useProgress(active: boolean): string {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    setI(0);
    const t = setInterval(
      () => setI((n) => Math.min(n + 1, en.intake.progress.length - 1)),
      PROGRESS_STEP_MS,
    );
    return () => clearInterval(t);
  }, [active]);
  return en.intake.progress[i] ?? en.intake.progress[0];
}

type Matched = IndustryMatchResponse & { top: IndustryOption };

/**
 * The intake (spec §5.1): about the business → confirm the industry → ranked or budget → make the plan.
 * The form shows one step at a time, with a progress rail on wider screens.
 */
export function IntakePage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [about, setAbout] = useState<About>(() => ({
    country: defaultCountry(
      navigator.languages?.length ? navigator.languages : [navigator.language],
    ),
    description: '',
    place: null,
    teamSize: undefined,
  }));
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [options, setOptions] = useState<PlanOptions>({
    mode: 'ranked',
    amountText: '',
    period: 'year',
  });
  const [match, setMatch] = useState<Matched | null>(null);
  const [industry, setIndustry] = useState<IndustryOption | null>(null);
  const [needsMoreDetail, setNeedsMoreDetail] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    document.documentElement.scrollTop = 0;
  }, [step]);
  function goTo(next: 1 | 2 | 3) {
    moved.current = true;
    setStep(next);
  }

  const matchIndustry = useMutation({
    mutationFn: () =>
      api.matchIndustry({ country: about.country, description: about.description.trim() }),
    onSuccess: (res) => {
      if (res.needsMoreDetail || !res.top) {
        setNeedsMoreDetail(true);
        descriptionRef.current?.focus();
        return;
      }
      setMatch({ ...res, top: res.top });
      setIndustry(null);
      goTo(2);
    },
  });

  const createPlan = useMutation({
    mutationFn: (req: PlanRequest) => api.createPlan(req),
    onSuccess: (plan) => {
      qc.setQueryData(['plan', plan.id], plan);
      void navigate({ to: '/plan/$id', params: { id: plan.id } });
    },
    // Each person-check token works once, so a failed request needs a fresh one.
    onError: () => setAttempt((a) => a + 1),
  });
  const progress = useProgress(createPlan.isPending);

  function updateAbout(next: Partial<About>) {
    setAbout((a) => ({ ...a, ...next }));
    if (next.country && next.country !== about.country) {
      setOptions((previous) => ({ ...previous, amountText: '' }));
    }
    if (next.description !== undefined) setNeedsMoreDetail(false);
    matchIndustry.reset();
  }

  function submitPlan(mode: Mode, budget: Budget | undefined, token: string) {
    if (!about.place || !about.teamSize || !industry) return;
    createPlan.mutate({
      country: about.country,
      description: about.description.trim(),
      placeId: about.place.id,
      teamSize: about.teamSize,
      industryCode: industry.code,
      mode,
      ...(budget ? { budget } : {}),
      turnstileToken: token,
    });
  }

  const s = en.intake;
  const titles = [s.step1.title, s.step2.title, s.step3.title] as const;
  const summaries = [about.place && placeLabel(about.place), industry?.title];
  return (
    <Shell>
      <div className="bg-canvas">
        <div className="border-b bg-background">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7">
            <h1 className="text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">
              {s.title}
            </h1>
            <p className="mt-2 text-muted-foreground text-pretty">{s.lead}</p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-5 sm:px-6 sm:py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:items-start lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
          <aside className="grid gap-3 md:sticky md:top-6 md:gap-5">
            <div className="md:hidden">
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                {s.stepOf(step, TOTAL_STEPS)}
              </p>
              <StepProgress step={step} total={TOTAL_STEPS} label={s.progressLabel} />
            </div>
            <ol
              aria-label={s.progressLabel}
              className="hidden gap-2 rounded-2xl border bg-card p-3 md:grid"
            >
              {s.rail.map((item, index) => {
                const n = index + 1;
                return (
                  <li
                    key={item.title}
                    aria-current={step === n ? 'step' : undefined}
                    className={cn(
                      'grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl px-3 py-3',
                      step === n && 'bg-secondary',
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'grid size-8 place-items-center rounded-lg border bg-background text-sm font-semibold',
                        step === n && 'border-primary bg-primary text-primary-foreground',
                        step > n && 'border-transparent bg-secondary text-primary',
                      )}
                    >
                      {step > n ? <Check className="size-4" /> : n}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-0.5 text-[13px] text-muted-foreground">
                        {(step > n && summaries[index]) || item.hint}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="hidden items-center gap-2 px-3 text-sm text-muted-foreground md:flex">
              <LockKeyhole aria-hidden className="size-4 shrink-0 text-primary" /> {s.privacy}
            </p>
          </aside>

          <section
            aria-labelledby="intake-step"
            className="min-w-0 rounded-2xl border bg-card shadow-sm"
          >
            <div className="border-b px-4 py-4 sm:px-6">
              <p className="mb-1 hidden text-sm font-semibold text-primary md:block">
                {s.stepOf(step, TOTAL_STEPS)}
              </p>
              <h2
                id="intake-step"
                ref={heading}
                tabIndex={-1}
                className="text-2xl font-semibold tracking-[-0.03em]"
              >
                {titles[step - 1]}
              </h2>
              {step !== 1 && (
                <Button
                  size="sm"
                  variant="link"
                  className="mt-1 -ml-1 px-1"
                  onClick={() => {
                    createPlan.reset();
                    goTo(step === 3 ? 2 : 1);
                  }}
                  disabled={createPlan.isPending}
                >
                  <ArrowLeft aria-hidden />
                  {step === 3 ? s.step3.back : s.step2.edit}
                </Button>
              )}
            </div>
            <div className="p-4 sm:p-6">
              {step === 1 && (
                <StepAboutForm
                  about={about}
                  onChange={updateAbout}
                  onContinue={() => {
                    setNeedsMoreDetail(false);
                    matchIndustry.mutate();
                  }}
                  checking={matchIndustry.isPending}
                  needsMoreDetail={needsMoreDetail}
                  error={matchIndustry.error}
                  descriptionRef={descriptionRef}
                />
              )}
              {step === 2 && match && (
                <StepIndustryChoice
                  description={about.description.trim()}
                  match={match}
                  onChoose={(choice) => {
                    setIndustry(choice);
                    goTo(3);
                  }}
                />
              )}
              {step === 3 && (
                <StepPlanForm
                  country={about.country}
                  options={options}
                  onOptionsChange={(next) => setOptions((previous) => ({ ...previous, ...next }))}
                  onSubmit={submitPlan}
                  pending={createPlan.isPending}
                  progress={progress}
                  error={createPlan.error}
                  attempt={attempt}
                />
              )}
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}
