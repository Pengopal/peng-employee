import { Link } from '@tanstack/react-router';
import type { Guide } from '@peng/shared/guides';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';

const g = en.guides;

/** One AI guide in a list: what it is, what it costs and takes, why it fits (from the AI, plain text), and a link to the steps. */
export function GuideCard({
  guide,
  why,
  from,
}: {
  guide: Guide;
  why: string | null;
  from?: string;
}) {
  return (
    <article
      aria-label={guide.title}
      className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border bg-card p-4 break-inside-avoid shadow-sm sm:p-5"
    >
      <p className="rounded-lg bg-secondary/70 px-2.5 py-1 text-[13px] font-medium text-foreground">
        {g.cost[guide.cost]} · {g.effort[guide.effort]}
      </p>
      <h3 className="text-lg leading-snug font-semibold tracking-[-0.02em]">{guide.title}</h3>
      {why ? (
        <p className="text-[15px]">
          <span className="font-medium">{en.plan.why}</span> <span>{why}</span>
        </p>
      ) : (
        <p className="text-[15px] text-muted-foreground">{guide.summary}</p>
      )}
      <p className="text-sm">
        <span className="text-muted-foreground">{g.tools}: </span>
        {guide.tools.map((t) => t.name).join(', ')}
      </p>
      <div data-print-hide className="mt-auto pt-1">
        <Button asChild variant="outline">
          <Link to="/guides/$slug" params={{ slug: guide.slug }} search={from ? { from } : {}}>
            {g.open}
          </Link>
        </Button>
      </div>
    </article>
  );
}
