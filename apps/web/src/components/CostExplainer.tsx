import { useId } from 'react';
import type { CostRules } from '@peng/shared';
import { en } from '@/copy/en.ts';

const c = en.plan.costs;

/** "What's included in this cost?": the country's included and left-out costs, notes and rate sources. */
export function CostExplainer({ rules }: { rules: CostRules }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="grid gap-3 text-sm">
      <h2 id={id} className="text-base font-semibold">
        {c.title}
      </h2>
      <p className="text-muted-foreground">{en.plan.costBasis}</p>
      <div className="grid gap-1">
        <h3 className="font-medium">{c.included}</h3>
        <ul className="grid list-disc gap-1 pl-5">
          {rules.included.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div className="grid gap-1">
        <h3 className="font-medium">{c.notIncluded}</h3>
        <ul className="grid list-disc gap-1 pl-5 text-muted-foreground">
          {rules.notIncluded.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      {rules.notes.map((note) => (
        <p key={note} className="text-muted-foreground">
          {note}
        </p>
      ))}
      <p className="text-[13px] text-muted-foreground">{c.taxYear(rules.taxYear)}</p>
      <div className="grid gap-1 text-[13px]">
        <h3 className="font-medium">{en.plan.sources}</h3>
        <ul className="grid gap-1">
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
