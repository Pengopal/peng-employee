import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import { ArrowLeftIcon, CopyIcon } from 'lucide-react';
import type { Guide } from '@peng/shared/guides';
import { ErrorNote } from '@/components/ErrorNote.tsx';
import { Shell } from '@/components/Shell.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Skeleton } from '@/components/ui/skeleton.tsx';
import { en } from '@/copy/en.ts';
import { monthYear, planIdOrUndefined, useGuides } from '@/guides/load.ts';
import '@/styles/print.css';

const g = en.guides;
const LINK = 'text-primary underline-offset-4 hover:underline';

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid content-start gap-3">
      <h2 className="text-xl font-semibold tracking-[-0.025em]">{title}</h2>
      {children}
    </section>
  );
}

function Outside({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(g.copied);
  } catch {
    toast.error(g.copyFailed);
  }
}

/** One AI guide, step by step (spec §8). `from` is the plan the owner came from, when it is a real plan id. */
export function GuidePage({ slug, from }: { slug: string; from?: string }) {
  const guides = useGuides();
  const planId = planIdOrUndefined(from);

  let content: ReactNode;
  if (guides.isPending) {
    content = (
      <div className="grid gap-4" aria-busy="true">
        <Skeleton className="h-9 w-96 max-w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  } else if (guides.isError) {
    content = <ErrorNote error={guides.error} onRetry={() => void guides.refetch()} />;
  } else {
    const guide = guides.data.bySlug(slug);
    content = guide ? <GuideBody guide={guide} /> : <p className="text-lg">{g.notFound}</p>;
  }

  return (
    <Shell>
      <div className="mx-auto max-w-5xl px-4 pt-7 pb-14 sm:px-6 sm:pt-10">
        <div className="grid gap-5">
          <nav data-print-hide className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {planId && (
              <Link
                to="/plan/$id"
                params={{ id: planId }}
                className={`inline-flex items-center gap-1 ${LINK}`}
              >
                <ArrowLeftIcon aria-hidden className="size-4" />
                {g.back}
              </Link>
            )}
            <Link to="/guides" className={LINK}>
              {g.all}
            </Link>
          </nav>
          {content}
        </div>
      </div>
    </Shell>
  );
}

function GuideBody({ guide }: { guide: Guide }) {
  return (
    <article className="grid gap-7 sm:gap-9">
      <div className="grid gap-3 rounded-2xl border bg-card p-5 shadow-sm sm:p-8">
        <h1 className="max-w-3xl text-3xl leading-tight font-semibold tracking-[-0.04em] text-pretty sm:text-4xl">
          {guide.title}
        </h1>
        <p className="max-w-3xl text-pretty text-muted-foreground">{guide.summary}</p>
        <ul className="mt-1 flex flex-wrap gap-2 text-sm font-medium">
          {[g.cost[guide.cost], g.effort[guide.effort], g.skill[guide.skill]].map((label) => (
            <li key={label} className="rounded-lg bg-secondary px-2.5 py-1">
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 rounded-2xl border bg-card p-5 sm:grid-cols-2 sm:p-6">
        <Part title={g.youNeed}>
          <ul className="grid list-disc gap-1.5 pl-5">
            {guide.youNeed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Part>

        <Part title={g.tools}>
          <ul className="grid gap-2">
            {guide.tools.map((t) => (
              <li key={t.name}>
                <Outside href={t.url}>{t.name}</Outside>
                <span className="text-muted-foreground"> · {t.note}</span>
              </li>
            ))}
          </ul>
        </Part>
      </div>

      <Part title={g.steps}>
        <ol aria-label={g.steps} className="grid gap-3">
          {guide.steps.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-2xl border bg-card p-4 break-inside-avoid sm:gap-x-4 sm:p-5"
            >
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-semibold text-primary"
                data-numeric
              >
                {i + 1}
              </span>
              <div className="grid min-w-0 gap-2">
                <h3 className="text-lg leading-snug font-semibold">{s.title}</h3>
                <p className="text-pretty text-muted-foreground">{s.body}</p>
                {s.example && (
                  <figure className="grid gap-2 rounded-lg border bg-muted/40 p-3">
                    <figcaption className="flex items-center justify-between gap-3 text-[13px] text-muted-foreground">
                      {g.example}
                      <Button
                        data-print-hide
                        size="sm"
                        variant="outline"
                        onClick={() => void copy(s.example!)}
                      >
                        <CopyIcon aria-hidden />
                        {g.copy}
                      </Button>
                    </figcaption>
                    <p className="text-[15px] whitespace-pre-wrap">{s.example}</p>
                  </figure>
                )}
                {s.tip && (
                  <p className="text-[15px]">
                    <span className="font-medium">{g.tip}</span> {s.tip}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Part>

      <Part title={g.checks}>
        <ul className="grid list-disc gap-1.5 rounded-lg border border-warning/40 bg-warning-muted py-3 pr-4 pl-9">
          {guide.checks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Part>

      <div className="rounded-2xl border bg-card p-4 sm:p-5">
        <Part title={g.sources}>
          <ul className="grid gap-1.5 text-[15px]">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <Outside href={s.url}>{s.title}</Outside>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-muted-foreground">
            {g.checked(monthYear(guide.checkedOn))}
          </p>
        </Part>
      </div>
    </article>
  );
}
