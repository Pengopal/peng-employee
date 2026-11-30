import { useEffect, useId, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import { LinkIcon, PrinterIcon } from 'lucide-react';
import {
  COST_RULES,
  COUNTRIES,
  fitBudget,
  type CostRules,
  type Hours,
  type Plan,
  type PlanGuide,
  type PlanRole,
  type Tier,
} from '@peng/shared';
import { api, ApiError } from '@/api/client.ts';
import { CostExplainer } from '@/components/CostExplainer.tsx';
import { GuideCard } from '@/components/GuideCard.tsx';
import { RoleCard, roleCost } from '@/components/RoleCard.tsx';
import { Shell } from '@/components/Shell.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Skeleton } from '@/components/ui/skeleton.tsx';
import { en } from '@/copy/en.ts';
import { formatMoney } from '@/format.ts';
import { ErrorNote } from '@/components/ErrorNote.tsx';
import { useGuides } from '@/guides/load.ts';
import '@/styles/print.css';

const p = en.plan;
const TIERS: Tier[] = ['first', 'next', 'grow'];

function Group({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="grid gap-3">
      <h2 id={id} className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** The plan's AI guides (spec §8). Skeletons while the library loads; hidden if it cannot load or none are known. */
function GuidesGroup({ picks, planId }: { picks: PlanGuide[]; planId: string }) {
  const guides = useGuides();
  if (picks.length === 0 || guides.isError) return null;
  const known = guides.data
    ? picks.flatMap((pick) => {
        const guide = guides.data.bySlug(pick.slug);
        return guide ? [{ guide, why: pick.why }] : [];
      })
    : null;
  if (known && known.length === 0) return null;
  return (
    <Group title={en.guides.section}>
      <p className="text-[13px] text-muted-foreground">{en.guides.note}</p>
      {known
        ? known.map(({ guide, why }) => (
            <GuideCard key={guide.slug} guide={guide} why={why} from={planId} />
          ))
        : picks.map((pick) => <Skeleton key={pick.slug} className="h-40 w-full" />)}
    </Group>
  );
}

function StartOver() {
  return (
    <Button asChild variant="outline">
      <Link to="/plan/new">{en.app.startOver}</Link>
    </Button>
  );
}

/** A saved plan (spec §5.2), loaded by id so a shared link shows the same plan. */
export function PlanPage({ id }: { id: string }) {
  const plan = useQuery({
    queryKey: ['plan', id],
    queryFn: () => api.getPlan(id),
    staleTime: Infinity,
  });

  if (plan.isPending) {
    return (
      <Shell>
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:px-6" aria-busy="true">
          <p className="sr-only">{p.loading}</p>
          <Skeleton className="h-9 w-72" />
          <Skeleton className="h-5 w-96 max-w-full" />
          <Skeleton className="h-48 w-full max-w-3xl" />
          <Skeleton className="h-48 w-full max-w-3xl" />
        </div>
      </Shell>
    );
  }
  if (plan.isError) {
    const notFound = plan.error instanceof ApiError && plan.error.status === 404;
    return (
      <Shell>
        <div className="mx-auto grid max-w-2xl gap-4 px-4 py-10 sm:px-6">
          {notFound ? (
            <p className="text-lg">{en.errors.notFound}</p>
          ) : (
            <ErrorNote error={plan.error} onRetry={() => void plan.refetch()} />
          )}
          <div>
            <StartOver />
          </div>
        </div>
      </Shell>
    );
  }
  return <PlanView plan={plan.data} />;
}

function PlanView({ plan }: { plan: Plan }) {
  const rules: CostRules | undefined = COST_RULES[plan.country];
  const meta = COUNTRIES[plan.country];
  const region = plan.location.regionCode;
  const money = (n: number) => formatMoney(n, plan.country);

  const fit =
    plan.mode === 'budget' && plan.budget && rules
      ? fitBudget(plan.roles, plan.budget, region, rules)
      : null;
  const pickedHours = new Map(fit?.fits.map((f) => [f.role.code, f.hours]));
  const [chosen, setChosen] = useState<Record<string, Hours>>({});

  // Browsers without ::details-content print closed <details> shut; open them all for the printout.
  useEffect(() => {
    const open = () =>
      document.querySelectorAll('main details').forEach((d) => d.setAttribute('open', ''));
    window.addEventListener('beforeprint', open);
    return () => window.removeEventListener('beforeprint', open);
  }, []);
  const hoursOf = (r: PlanRole): Hours =>
    chosen[r.code] ?? pickedHours.get(r.code) ?? r.suggestedHours;
  const costOf = (r: PlanRole) => roleCost(r, hoursOf(r), region, rules);
  const numbers = new Map(plan.roles.map((r, i) => [r.code, i + 1]));

  const card = (r: PlanRole) => (
    <RoleCard
      key={r.code}
      n={numbers.get(r.code)!}
      role={r}
      country={plan.country}
      regionCode={region}
      rules={rules}
      hours={hoursOf(r)}
      onHours={(h) => setChosen((c) => ({ ...c, [r.code]: h }))}
      dataVersion={plan.dataVersion}
    />
  );

  const sum = (roles: PlanRole[]) =>
    roles.reduce<{ n: number; total: number }>(
      (acc, r) => {
        const c = costOf(r);
        return c === null ? acc : { n: acc.n + 1, total: acc.total + c };
      },
      { n: 0, total: 0 },
    );

  let body: ReactNode;
  let headline: ReactNode = null;
  if (fit && plan.budget) {
    const fitsRoles = fit.fits.map((f) => f.role);
    const used = sum(fitsRoles).total;
    const later = plan.roles.filter((r) => !pickedHours.has(r.code));
    headline =
      fitsRoles.length > 0 ? (
        <p className="rounded-lg bg-secondary px-4 py-3 font-medium" data-numeric>
          {p.budget.summary(money(used), money(fit.budgetYearly))}
        </p>
      ) : fit.cheapest ? (
        <p role="status" className="rounded-lg border border-warning/40 bg-warning-muted px-4 py-3">
          {p.budget.nothingFits(
            fit.cheapest.role.title,
            p[fit.cheapest.hours].toLowerCase(),
            money(fit.cheapest.yearly),
          )}
        </p>
      ) : null;
    body = (
      <>
        {fitsRoles.length > 0 && <Group title={p.budget.fits}>{fitsRoles.map(card)}</Group>}
        {later.length > 0 && <Group title={p.budget.later}>{later.map(card)}</Group>}
      </>
    );
  } else if (plan.degraded || plan.roles.every((r) => r.tier === null)) {
    headline = (
      <p role="status" className="rounded-lg border border-warning/40 bg-warning-muted px-4 py-3">
        {p.degraded}
      </p>
    );
    body = <div className="grid gap-3">{plan.roles.map(card)}</div>;
  } else {
    const first = sum(plan.roles.filter((r) => r.tier === 'first'));
    if (first.n > 0) {
      headline = (
        <p className="rounded-lg bg-secondary px-4 py-3 font-medium" data-numeric>
          {p.totalFirst(first.n, money(first.total))}
        </p>
      );
    }
    body = TIERS.map((t) => {
      const roles = plan.roles.filter((r) => r.tier === t);
      return roles.length > 0 ? (
        <Group key={t} title={p.tiers[t]}>
          {roles.map(card)}
        </Group>
      ) : null;
    });
  }

  async function share() {
    const url = `${window.location.origin}/plan/${encodeURIComponent(plan.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success(p.copied);
    } catch {
      toast.error(p.copyFailed);
    }
  }

  const where = [plan.location.placeName, plan.location.regionCode].join(', ');

  return (
    <Shell>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-28 sm:px-6 sm:pt-10 lg:grid-cols-[1fr_300px] lg:items-start lg:pb-10">
        <div className="grid min-w-0 gap-6">
          <div>
            <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.025em]">
              {p.title}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {plan.industry.title} · {where} <span aria-hidden>{meta.flag}</span>
            </p>
          </div>
          {headline}
          {!rules && <p className="text-sm text-muted-foreground">{p.noCostRules}</p>}
          {body}
          <GuidesGroup picks={plan.guides} planId={plan.id} />
        </div>

        <aside className="grid gap-6 lg:sticky lg:top-6">
          <div
            data-print-hide
            className="flex gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:overflow-x-auto max-lg:border-t max-lg:bg-background max-lg:px-4 max-lg:py-3 lg:flex-col lg:[&>*]:w-full"
          >
            <Button onClick={() => void share()}>
              <LinkIcon aria-hidden />
              {p.share}
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <PrinterIcon aria-hidden />
              {p.print}
            </Button>
            <StartOver />
          </div>
          {rules && (
            <div className="rounded-lg border p-4">
              <CostExplainer rules={rules} />
            </div>
          )}
        </aside>
      </div>
    </Shell>
  );
}
