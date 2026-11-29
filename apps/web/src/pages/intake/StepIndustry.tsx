import type { IndustryMatchResponse, IndustryOption } from '@peng/shared';
import { Disclosure } from '@/components/Disclosure.tsx';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';
import { StepActions } from './shared.tsx';

const s2 = en.intake.step2;

/**
 * Step 2: "Sounds like: Retail bakeries", with a plain sentence, Yes, and the close alternatives behind
 * "Not quite?". The industry code shows only inside Details (AGENTS.md rule 4). The person's own words are
 * quoted back as plain text (rule 5).
 */
export function StepIndustryChoice({
  description,
  match,
  onChoose,
}: {
  description: string;
  match: IndustryMatchResponse & { top: IndustryOption };
  onChoose: (industry: IndustryOption) => void;
}) {
  const { top, alternatives } = match;
  return (
    <div className="grid gap-5">
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">{s2.basedOn}</p>
        <blockquote className="border-l-2 pl-3 text-sm break-words whitespace-pre-line">
          “{description}”
        </blockquote>
      </div>

      <div className="grid gap-3 rounded-lg border p-4 sm:p-5">
        <p className="text-sm text-muted-foreground">{s2.soundsLike}</p>
        <p className="-mt-2 text-xl font-semibold tracking-[-0.015em]">{top.title}</p>
        <p className="text-[15px]">{top.plainSentence}</p>
        <Disclosure summary={s2.details}>
          <dl className="flex gap-2 text-muted-foreground">
            <dt>{s2.industryCode}:</dt>
            <dd className="font-mono" data-numeric>
              {top.code}
            </dd>
          </dl>
        </Disclosure>
        <StepActions>
          <Button onClick={() => onChoose(top)}>{s2.yes}</Button>
        </StepActions>
      </div>

      {alternatives.length > 0 && (
        <Disclosure summary={s2.notQuite(alternatives.length)}>
          <ul className="grid gap-2">
            {alternatives.map((alt) => (
              <li
                key={alt.code}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="grid min-w-0 flex-1 gap-0.5">
                  <p className="font-medium text-foreground">{alt.title}</p>
                  <p className="text-muted-foreground">{alt.plainSentence}</p>
                </div>
                <Button variant="outline" onClick={() => onChoose(alt)}>
                  {s2.pick}
                </Button>
              </li>
            ))}
          </ul>
        </Disclosure>
      )}
    </div>
  );
}

/** Step 2 once done. */
export function StepIndustrySummary({ industry }: { industry: IndustryOption }) {
  return (
    <p className="text-sm">
      <span className="text-muted-foreground">{s2.chosen}:</span>{' '}
      <span className="font-medium">{industry.title}</span>
    </p>
  );
}
