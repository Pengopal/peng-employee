import { useId } from 'react';
import type { CostRules } from '@peng/shared';
import { en } from '@/copy/en.ts';

const c = en.plan.costs;

/** "What's included in this cost?": the country's included and left-out costs, notes and rate sources. */
export function CostExplainer({ rules }: { rules: CostRules }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="grid gap-4">
      <div>
        <h2 id={id} className="text-2xl font-semibold tracking-[-0.03em]">
          {c.title}
        </h2>
        <p className="mt-1 text-muted-foreground">{en.plan.costBasis}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { title: c.included, lines: rules.included },
          { title: c.notIncluded, lines: rules.notIncluded },
        ].map(({ title, lines }) => (
          <div
            key={title}
            className="grid content-start gap-3 rounded-2xl border bg-card p-4 shadow-sm sm:p-5"
          >
            <h3 className="font-semibold">{title}</h3>
            <ul className="grid list-disc gap-2 pl-5 text-sm text-muted-foreground marker:text-primary">
              {lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-3 rounded-2xl border bg-card p-4 text-sm shadow-sm sm:p-5">
        <h3 className="text-base font-semibold">{en.plan.sources}</h3>
        {rules.notes.map((note) => (
          <p key={note} className="text-muted-foreground">
            {note}
          </p>
        ))}
        <p className="text-muted-foreground">{c.taxYear(rules.taxYear)}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {Object.entries(rules.sources).map(([key, url]) => (
            <li key={key} className="break-all">
              <a
                href={url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-primary underline-offset-4 hover:underline"
              >
                {new URL(url).hostname}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
