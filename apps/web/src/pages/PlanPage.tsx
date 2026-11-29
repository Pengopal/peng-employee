import { Shell } from '@/components/Shell.tsx';
import { en } from '@/copy/en.ts';

/** A saved plan. Task 14 builds the roles, costs and sharing; this is the page frame they go into. */
export function PlanPage({ id }: { id: string }) {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6" data-plan-id={id}>
        <h1 className="text-3xl font-semibold tracking-[-0.025em]">{en.plan.title}</h1>
        <p className="mt-2 text-muted-foreground">{en.plan.loading}</p>
      </div>
    </Shell>
  );
}
