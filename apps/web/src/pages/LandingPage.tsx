import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Banknote,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  ClipboardList,
  FileText,
  Landmark,
  MapPin,
  MessageCircle,
  Receipt,
  ShieldCheck,
  Star,
  Wallet,
} from 'lucide-react';
import { COST_RULES, type Hours } from '@peng/shared';
import { RoleCard } from '@/components/RoleCard.tsx';
import { Shell } from '@/components/Shell.tsx';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';
import { cn } from '@/lib/utils.ts';
import { SAMPLE } from './landing/sample.ts';

const l = en.landing;
const SECTIONS = [l.how, l.cost, l.guides, l.data, l.privacy] as const;
const STEP_ICONS = [ClipboardList, BriefcaseBusiness, Wallet] as const;
const COST_ICONS = [MapPin, Banknote, CalendarClock, FileText] as const;
const GUIDE_ICONS = [MessageCircle, Receipt, Star] as const;
const SECTION_WIDTH = 'mx-auto max-w-6xl px-4 sm:px-6';

function Cta({ size = 'lg', light = false }: { size?: 'lg' | 'default'; light?: boolean }) {
  return (
    <Button asChild size={size} className={cn(light && 'bg-white text-ink hover:bg-blue-50')}>
      <Link to="/plan/new">
        {l.cta} <ArrowRight aria-hidden />
      </Link>
    </Button>
  );
}

function HeaderActions() {
  return (
    <div className="flex items-center gap-6">
      <nav aria-label={l.navLabel} className="hidden items-center gap-5 text-sm lg:flex">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
            {s.nav}
          </a>
        ))}
      </nav>
      <div className="hidden sm:block">
        <Cta size="default" />
      </div>
    </div>
  );
}

function SectionHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="grid max-w-xl content-start gap-3">
      <h2
        id={id}
        className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]"
      >
        {title}
      </h2>
      <p className="text-base text-pretty text-muted-foreground">{lead}</p>
    </div>
  );
}

function SectionIcon({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary [&_svg]:size-5"
    >
      {children}
    </span>
  );
}

export function LandingPage() {
  const [hours, setHours] = useState<Hours>('full');

  return (
    <Shell action={<HeaderActions />}>
      <section aria-labelledby="hero-heading" className="landing-hero">
        <div
          className={cn(
            SECTION_WIDTH,
            'grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:gap-14',
          )}
        >
          <div>
            <h1
              id="hero-heading"
              className="max-w-[18ch] text-[clamp(2.45rem,4.8vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.06em] text-balance"
            >
              {l.hero.title}
            </h1>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-pretty text-blue-100 sm:text-lg">
              {l.hero.lead}
            </p>
            <div className="mt-7 grid justify-items-start gap-3">
              <Cta light />
              <p className="text-sm text-blue-100">{l.ctaNote}</p>
            </div>
          </div>

          <div className="grid min-w-0 gap-3 rounded-[1.35rem] border border-white/20 bg-white/10 p-2.5 text-foreground shadow-2xl shadow-black/25 sm:p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 py-1.5 text-blue-50">
              <div>
                <p className="text-[13px] font-medium text-blue-100">{l.hero.sampleBusiness}</p>
                <p className="text-base font-semibold">{l.hero.sampleLabel}</p>
              </div>
              <p className="flex items-center gap-1.5 rounded-lg border border-white/20 px-2 py-1 text-[13px]">
                <MapPin aria-hidden className="size-3.5" /> {l.hero.samplePlace}
              </p>
            </div>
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

      <div className="border-b bg-background">
        <dl className={cn(SECTION_WIDTH, 'grid gap-3 py-4 sm:grid-cols-3 sm:gap-6 sm:py-5')}>
          {l.hero.countries.map(({ name, source }) => (
            <div key={name} className="flex items-center gap-3">
              <Landmark aria-hidden className="size-5 shrink-0 text-primary" />
              <div>
                <dt className="text-sm font-semibold">{name}</dt>
                <dd className="text-[13px] text-muted-foreground">{source}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <section id={l.how.id} aria-labelledby="how-heading" className="bg-background">
        <div className={cn(SECTION_WIDTH, 'grid gap-8 py-13 sm:gap-10 sm:py-19')}>
          <SectionHead id="how-heading" title={l.how.title} lead={l.how.lead} />
          <ol className="grid gap-4 md:grid-cols-3">
            {l.how.steps.map(({ title, body }, i) => {
              const Icon = STEP_ICONS[i]!;
              return (
                <li
                  key={title}
                  className="grid content-start gap-3 rounded-2xl border bg-canvas p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <SectionIcon>
                      <Icon />
                    </SectionIcon>
                    <span aria-hidden className="text-sm font-semibold tabular-nums text-primary">
                      {i + 1} / {l.how.steps.length}
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="text-[15px] text-pretty text-muted-foreground">{body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id={l.cost.id} aria-labelledby="cost-heading" className="border-y bg-secondary/55">
        <div
          className={cn(
            SECTION_WIDTH,
            'grid gap-8 py-13 sm:py-19 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-start lg:gap-12',
          )}
        >
          <SectionHead id="cost-heading" title={l.cost.title} lead={l.cost.lead} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {l.cost.items.map(({ title, body }, i) => {
              const Icon = COST_ICONS[i]!;
              return (
                <li key={title} className="grid content-start gap-2 rounded-2xl border bg-card p-5">
                  <Icon aria-hidden className="mb-1 size-5 text-primary" />
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-pretty text-muted-foreground">{body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id={l.guides.id} aria-labelledby="guides-heading" className="bg-background">
        <div className={cn(SECTION_WIDTH, 'grid gap-8 py-13 sm:py-19')}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead id="guides-heading" title={l.guides.title} lead={l.guides.lead} />
            <Button asChild variant="outline">
              <Link to="/guides">
                {l.guides.all} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-3 md:grid-cols-3">
            {l.guides.examples.map((title, i) => {
              const Icon = GUIDE_ICONS[i]!;
              return (
                <li key={title} className="flex">
                  <Link
                    to="/guides/$slug"
                    params={{ slug: l.guides.slugs[i]! }}
                    className="flex w-full flex-wrap items-start gap-3 rounded-2xl border bg-card p-5 font-semibold transition-colors hover:border-primary hover:bg-canvas"
                  >
                    <SectionIcon>
                      <Icon />
                    </SectionIcon>
                    <span className="min-w-0 flex-1 text-pretty">{title}</span>
                    <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id={l.data.id} aria-labelledby="data-heading" className="border-y bg-canvas">
        <div
          className={cn(
            SECTION_WIDTH,
            'grid gap-8 py-13 sm:py-19 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12',
          )}
        >
          <SectionHead id="data-heading" title={l.data.title} lead={l.data.lead} />
          <div className="grid gap-4">
            <ul className="divide-y rounded-2xl border bg-card px-4 sm:px-5">
              {l.data.rows.map(({ country, source, area }) => (
                <li
                  key={country}
                  className="grid gap-1 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4"
                >
                  <h3 className="text-sm font-semibold">{country}</h3>
                  <div>
                    <p className="text-sm font-medium">{source}</p>
                    <p className="text-[13px] text-muted-foreground">{area}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-sm text-pretty text-muted-foreground">{l.data.rule}</p>
          </div>
        </div>
      </section>

      <div className={cn(SECTION_WIDTH, 'grid gap-10 py-13 sm:gap-14 sm:py-17')}>
        <section
          id={l.privacy.id}
          aria-labelledby="privacy-heading"
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12"
        >
          <div className="flex items-start gap-4">
            <SectionIcon>
              <ShieldCheck />
            </SectionIcon>
            <SectionHead id="privacy-heading" title={l.privacy.title} lead={l.privacy.lead} />
          </div>
          <ul className="grid content-center gap-3 text-[15px]">
            {l.privacy.items.map((item) => (
              <li key={item} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section
          aria-labelledby="closing-heading"
          className="landing-hero flex flex-wrap items-center justify-between gap-6 rounded-2xl p-6 sm:p-10"
        >
          <div>
            <h2
              id="closing-heading"
              className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance"
            >
              {l.closing.title}
            </h2>
            <p className="mt-2 text-[15px] text-blue-100">{l.closing.lead}</p>
          </div>
          <Cta light />
        </section>
      </div>
    </Shell>
  );
}
