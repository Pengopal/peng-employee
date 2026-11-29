import { Shell } from '@/components/Shell.tsx';
import { en } from '@/copy/en.ts';

/** The intake flow. Task 13 builds the steps; this is the page frame they go into. */
export function IntakePage() {
  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-[-0.025em]">{en.intake.title}</h1>
        <p className="mt-2 text-muted-foreground">{en.intake.lead}</p>
      </div>
    </Shell>
  );
}
