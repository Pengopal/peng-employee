import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import type {
  Budget,
  IndustryMatchResponse,
  IndustryOption,
  Mode,
  PlanRequest,
} from '@peng/shared';
import { api } from '@/api/client.ts';
import { Shell } from '@/components/Shell.tsx';
import { StepProgress } from '@/components/StepProgress.tsx';
import { en } from '@/copy/en.ts';
import { type About, StepAboutForm, StepAboutSummary } from './intake/StepAbout.tsx';
import { StepIndustryChoice, StepIndustrySummary } from './intake/StepIndustry.tsx';
import { StepPlanForm, StepPlanLocked } from './intake/StepPlan.tsx';
import { defaultCountry, StepSection, TOTAL_STEPS } from './intake/shared.tsx';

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
 * On a desktop the steps open one under another; on a phone each step has the screen to itself.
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
  const [match, setMatch] = useState<Matched | null>(null);
  const [industry, setIndustry] = useState<IndustryOption | null>(null);
  const [needsMoreDetail, setNeedsMoreDetail] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const headings = [
    useRef<HTMLHeadingElement>(null),
    useRef<HTMLHeadingElement>(null),
    useRef<HTMLHeadingElement>(null),
  ];
  const moved = useRef(false);
  useEffect(() => {
    // Move focus to the step that just opened, not on first load.
    if (!moved.current) return;
    headings[step - 1]?.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  return (
    <Shell>
      <div className="mx-auto max-w-[680px] px-4 pt-8 pb-4 sm:px-6 sm:pt-12">
        <div className="mb-5 grid gap-2 sm:hidden">
          <p className="text-[13px] text-muted-foreground">{s.stepOf(step, TOTAL_STEPS)}</p>
          <StepProgress step={step} total={TOTAL_STEPS} label={s.progressLabel} />
        </div>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.025em] text-balance">
          {s.title}
        </h1>
        <p className="mt-2 text-muted-foreground text-pretty">{s.lead}</p>

        <div className="mt-6">
          <StepSection
            ref={headings[0]}
            n={1}
            title={s.step1.title}
            state={step === 1 ? 'current' : 'done'}
          >
            {step === 1 ? (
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
            ) : (
              <StepAboutSummary about={about} onEdit={() => goTo(1)} />
            )}
          </StepSection>

          <StepSection
            ref={headings[1]}
            n={2}
            title={s.step2.title}
            state={step === 2 ? 'current' : step > 2 ? 'done' : 'locked'}
          >
            {step === 2 && match ? (
              <StepIndustryChoice
                description={about.description.trim()}
                match={match}
                onChoose={(choice) => {
                  setIndustry(choice);
                  goTo(3);
                }}
              />
            ) : step > 2 && industry ? (
              <StepIndustrySummary industry={industry} />
            ) : null}
          </StepSection>

          <StepSection
            ref={headings[2]}
            n={3}
            title={s.step3.title}
            state={step === 3 ? 'current' : 'locked'}
          >
            {step === 3 ? (
              <StepPlanForm
                country={about.country}
                onSubmit={submitPlan}
                pending={createPlan.isPending}
                progress={progress}
                error={createPlan.error}
                attempt={attempt}
              />
            ) : (
              <StepPlanLocked />
            )}
          </StepSection>
        </div>
      </div>
    </Shell>
  );
}
