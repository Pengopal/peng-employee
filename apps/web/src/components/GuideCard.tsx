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
      className="grid gap-3 rounded-lg border bg-card p-4 break-inside-avoid sm:p-5"
    >
      <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em]">{guide.title}</h3>
      <p className="text-sm text-muted-foreground">
        {g.cost[guide.cost]} · {g.effort[guide.effort]}
      </p>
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
      <div data-print-hide>
        <Button asChild variant="outline">
          <Link to="/guides/$slug" params={{ slug: guide.slug }} search={from ? { from } : {}}>
            {g.open}
          </Link>
        </Button>
      </div>
    </article>
  );
}
