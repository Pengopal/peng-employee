import { useEffect, useId, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import { BookOpen, Calculator, LinkIcon, MapPin, PrinterIcon } from 'lucide-react';
import { Tabs } from 'radix-ui';
import {
  COST_RULES,
  COUNTRIES,
  fitBudget,
  type CostRules,
  type Hours,
  type Plan,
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

function Group({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="grid gap-4">
      <div>
        <h2 id={id} className="text-2xl font-semibold tracking-[-0.03em]">
          {title}
        </h2>
        {lead && <p className="mt-1 text-muted-foreground">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

function StartOver({ className }: { className?: string }) {
  return (
    <Button asChild variant="outline" className={className}>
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
  return <PlanView key={id} plan={plan.data} />;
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
  const [tab, setTab] = useState<string>();
  const [printing, setPrinting] = useState(false);
  const guideLibrary = useGuides(plan.guides.length > 0).data;
  const guides = plan.guides.flatMap(({ slug, why }) => {
    const guide = guideLibrary?.bySlug(slug);
    return guide ? [{ guide, why }] : [];
  });

  // Open details for print and restore the owner's expanded rows afterward.
  useEffect(() => {
    const opened = new Set<HTMLDetailsElement>();
    const open = () => {
      flushSync(() => setPrinting(true));
      document.querySelectorAll<HTMLDetailsElement>('main details:not([open])').forEach((d) => {
        opened.add(d);
        d.open = true;
      });
    };
    const restore = () => {
      opened.forEach((d) => (d.open = false));
      opened.clear();
      setPrinting(false);
    };
    window.addEventListener('beforeprint', open);
    window.addEventListener('afterprint', restore);
    return () => {
      window.removeEventListener('beforeprint', open);
      window.removeEventListener('afterprint', restore);
    };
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

  let groups: { id: string; title: string; lead?: string; roles: PlanRole[] }[];
  let headline: ReactNode = null;
  if (fit && plan.budget) {
    const fitsRoles = fit.fits.map((f) => f.role);
    const used = sum(fitsRoles).total;
    const later = plan.roles.filter((r) => !pickedHours.has(r.code));
    headline =
      fitsRoles.length > 0 ? (
        <p className="text-lg leading-snug font-semibold" data-numeric>
          {p.budget.summary(money(used), money(fit.budgetYearly))}
        </p>
      ) : fit.cheapest ? (
        <p
          role="status"
          className="rounded-xl border border-warning/30 bg-warning-muted p-3 text-sm"
        >
          {p.budget.nothingFits(
            fit.cheapest.role.title,
            p[fit.cheapest.hours].toLowerCase(),
            money(fit.cheapest.yearly),
          )}
        </p>
      ) : null;
    groups = [
      { id: 'fits', title: p.budget.fits, lead: p.budget.fitsLead, roles: fitsRoles },
      { id: 'later', title: p.budget.later, lead: p.budget.laterLead, roles: later },
    ];
  } else if (plan.degraded || plan.roles.every((r) => r.tier === null)) {
    headline = (
      <p role="status" className="rounded-xl border border-warning/30 bg-warning-muted p-3 text-sm">
        {p.degraded}
      </p>
    );
    groups = [{ id: 'roles', title: p.tabs.roles, roles: plan.roles }];
  } else {
    const first = sum(plan.roles.filter((r) => r.tier === 'first'));
    if (first.n > 0) {
      headline = (
        <p className="text-lg leading-snug font-semibold" data-numeric>
          {p.totalFirst(first.n, money(first.total))}
        </p>
      );
    }
    groups = TIERS.map((t) => ({
      id: t,
      title: p.tiers[t],
      lead: p.tierLead[t],
      roles: plan.roles.filter((r) => r.tier === t),
    }));
  }

  const sections = [
    ...groups
      .filter((group) => group.roles.length > 0)
      .map(({ id, title, lead, roles }) => ({
        id,
        title,
        icon: null,
        content: (
          <Group title={title} lead={lead}>
            {roles.map(card)}
          </Group>
        ),
      })),
    {
      id: 'costs',
      title: p.tabs.costs,
      icon: Calculator,
      content: rules ? (
        <CostExplainer rules={rules} />
      ) : (
        <Group title={p.tabs.costs}>
          <p>{p.noCostRules}</p>
        </Group>
      ),
    },
    ...(guides.length
      ? [
          {
            id: 'guides',
            title: p.tabs.guides,
            icon: BookOpen,
            content: (
              <Group title={en.guides.section} lead={en.guides.note}>
                {guides.map(({ guide, why }) => (
                  <GuideCard key={guide.slug} guide={guide} why={why} from={plan.id} />
                ))}
              </Group>
            ),
          },
        ]
      : []),
  ];
  const active = sections.some((section) => section.id === tab) ? tab : sections[0]?.id;

  async function share() {
    const url = `${window.location.origin}/plan/${encodeURIComponent(plan.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success(p.copied);
    } catch {
      toast.error(p.copyFailed);
    }
  }

  const where = `${plan.location.placeName}, ${meta.regions[region] ?? region}`;

  return (
    <Shell>
      <div className="border-b bg-background">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-9">
          <p className="mb-1 text-sm font-semibold text-primary">{p.summary[plan.mode]}</p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{p.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-muted-foreground">
            <p>{plan.industry.title}</p>
            <p className="flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 text-primary" />
              {where}
            </p>
          </div>
        </div>
      </div>
      <div
        data-plan-layout
        className="mx-auto grid max-w-6xl gap-5 px-4 pt-5 pb-24 sm:px-6 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:items-start lg:gap-7 lg:pb-14"
      >
        <aside className="grid gap-4 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1">
          <div className="grid gap-3 rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
            <div>
              <h2 className="text-base font-semibold">{p.summary.title}</h2>
              <p className="text-sm text-muted-foreground">
                {p.summary.roles(plan.roles.length)} · {meta.currency}
              </p>
            </div>
            {headline && (
              <div className="border-t pt-3" aria-live="polite">
                {headline}
              </div>
            )}
            <div
              data-print-hide
              className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-2 border-t bg-background px-4 py-3 lg:static lg:grid-cols-1 lg:bg-transparent lg:px-0 lg:pt-4 lg:pb-0"
            >
              <Button aria-label={p.share} className="max-lg:px-2" onClick={() => void share()}>
                <LinkIcon aria-hidden className="hidden lg:block" />
                <span className="hidden lg:inline">{p.share}</span>
                <span className="lg:hidden">{p.shareShort}</span>
              </Button>
              <Button
                aria-label={p.print}
                variant="outline"
                className="max-lg:px-2"
                onClick={() => window.print()}
              >
                <PrinterIcon aria-hidden className="hidden lg:block" />
                <span className="hidden lg:inline">{p.print}</span>
                <span className="lg:hidden">{p.printShort}</span>
              </Button>
              <StartOver className="max-lg:px-2" />
            </div>
          </div>
        </aside>

        <Tabs.Root
          value={active}
          onValueChange={setTab}
          className="grid min-w-0 gap-5 lg:col-start-1 lg:row-start-1"
        >
          <Tabs.List
            data-print-hide
            aria-label={p.sections}
            className="flex flex-wrap gap-1 rounded-xl border bg-card p-1.5 shadow-sm"
          >
            {sections.map(({ id, title, icon: Icon }) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[state=active]:bg-ink data-[state=active]:text-white sm:px-3.5"
              >
                {Icon && <Icon aria-hidden className="size-4" />}
                {title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {sections.map(({ id, content }) => (
            <Tabs.Content
              key={id}
              value={id}
              forceMount
              hidden={!printing && active !== id}
              data-plan-panel
              className="min-w-0 rounded-lg"
            >
              {content}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </Shell>
  );
}
