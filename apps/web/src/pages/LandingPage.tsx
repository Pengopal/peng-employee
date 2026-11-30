import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Check } from 'lucide-react';
import { COST_RULES, type Hours } from '@peng/shared';
import { RoleCard } from '@/components/RoleCard.tsx';
import { Shell } from '@/components/Shell.tsx';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';
import { cn } from '@/lib/utils.ts';
import { SAMPLE } from './landing/sample.ts';

const l = en.landing;
const SECTIONS = [l.how, l.cost, l.guides, l.data, l.privacy] as const;

function Cta({ size = 'lg' }: { size?: 'lg' | 'default' }) {
  return (
    <Button asChild size={size}>
      <Link to="/plan/new">
        {l.cta} <ArrowRight aria-hidden />
      </Link>
    </Button>
  );
}

/** Section links (desktop only) and the call to action, in the shared header. */
function HeaderActions() {
  return (
    <div className="flex items-center gap-6">
      <nav aria-label={l.navLabel} className="hidden items-center gap-6 text-sm lg:flex">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {s.nav}
          </a>
        ))}
      </nav>
      {/* Too wide beside the logo on a phone; the hero's own button sits just below there. */}
      <div className="hidden sm:block">
        <Cta size="default" />
      </div>
    </div>
  );
}

/** A section's heading and lead on the left, its content on the right, above a 1px rule. */
function Section({
  id,
  title,
  lead,
  tinted = false,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn('scroll-mt-4 border-t', tinted && 'bg-muted/40')}
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2
            id={`${id}-heading`}
            className="text-2xl font-semibold tracking-[-0.02em] text-balance"
          >
            {title}
          </h2>
          <p className="mt-3 text-[15px] text-pretty text-muted-foreground">{lead}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** The public front page at `/`: what the app does, then into the form at `/plan/new`. */
export function LandingPage() {
  const [hours, setHours] = useState<Hours>('full');
  return (
    <Shell action={<HeaderActions />}>
      <section aria-labelledby="hero-heading">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-10 pb-14 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 lg:pb-20">
          <div>
            <h1
              id="hero-heading"
              className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
            >
              {l.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">{l.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-2">
              <div>
                <Cta />
              </div>
              <p className="text-[13px] text-muted-foreground">{l.ctaNote}</p>
            </div>
            <dl className="mt-10 max-w-xl border-t text-sm">
              {l.hero.countries.map((c) => (
                <div key={c.name} className="grid grid-cols-[9rem_minmax(0,1fr)] border-b py-3">
                  <dt className="font-medium">{c.name}</dt>
                  <dd className="text-muted-foreground">{c.source}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid content-start gap-2">
            <p className="text-[13px] font-medium text-muted-foreground">{l.hero.sampleLabel}</p>
            <RoleCard
              n={1}
              role={SAMPLE.role}
              country={SAMPLE.country}
              regionCode={SAMPLE.regionCode}
              rules={COST_RULES[SAMPLE.country]}
              hours={hours}
              onHours={setHours}
              dataVersion={SAMPLE.dataVersion}
            />
          </div>
        </div>
      </section>

      <Section id={l.how.id} title={l.how.title} lead={l.how.lead}>
        <ol className="divide-y border-y">
          {l.how.steps.map((s, i) => (
            <li
              key={s.title}
              className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[2rem_minmax(0,1fr)]"
            >
              <span
                aria-hidden
                className="font-mono text-xs text-muted-foreground tabular-nums sm:pt-1"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-pretty text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id={l.cost.id} title={l.cost.title} lead={l.cost.lead} tinted>
        <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
          {l.cost.items.map((item) => (
            <li key={item.title} className="bg-background p-5">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-1 text-sm text-pretty text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id={l.guides.id} title={l.guides.title} lead={l.guides.lead}>
        <ul className="grid gap-px overflow-hidden rounded-lg border bg-border">
          {l.guides.examples.map((title) => (
            <li key={title} className="bg-background p-5 font-medium">
              {title}
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-5">
          <Link to="/guides">
            {l.guides.all} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </Section>

      <Section id={l.data.id} title={l.data.title} lead={l.data.lead}>
        <div className="overflow-x-auto">
          <table className="w-full border-y text-left text-sm">
            <thead className="text-muted-foreground">
              <tr className="border-b">
                <th scope="col" className="py-3 pr-4 font-medium">
                  {l.data.headers.country}
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  {l.data.headers.source}
                </th>
                <th scope="col" className="py-3 font-medium">
                  {l.data.headers.area}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {l.data.rows.map((r) => (
                <tr key={r.country}>
                  <th scope="row" className="py-3 pr-4 font-medium">
                    {r.country}
                  </th>
                  <td className="py-3 pr-4">{r.source}</td>
                  <td className="py-3 text-muted-foreground">{r.area}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-pretty text-muted-foreground">{l.data.rule}</p>
      </Section>

      <Section id={l.privacy.id} title={l.privacy.title} lead={l.privacy.lead} tinted>
        <ul className="grid gap-3 text-[15px]">
          {l.privacy.items.map((item) => (
            <li key={item} className="flex gap-3">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="closing-heading" className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="closing-heading"
              className="text-3xl font-semibold tracking-[-0.02em] text-balance"
            >
              {l.closing.title}
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground">{l.closing.lead}</p>
          </div>
          <div>
            <Cta />
          </div>
        </div>
      </section>
    </Shell>
  );
}
