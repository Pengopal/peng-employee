import { useId, type Ref } from 'react';
import {
  COUNTRIES,
  COUNTRY_CODES,
  type CountryCode,
  type Place,
  type TeamSize,
} from '@peng/shared';
import { PlaceSearch } from '@/components/PlaceSearch.tsx';
import { Segmented } from '@/components/Segmented.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Label } from '@/components/ui/label.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx';
import { Textarea } from '@/components/ui/textarea.tsx';
import { en } from '@/copy/en.ts';
import { ErrorNote } from '@/components/ErrorNote.tsx';
import { StepActions } from './shared.tsx';

const s1 = en.intake.step1;
export const MIN_DESCRIPTION = 10;
const TEAM_SIZES = (['1', '2-5', '6+'] as const).map((value) => ({
  value,
  label: en.intake.teamSizes[value],
}));

export type About = {
  country: CountryCode;
  description: string;
  place: Place | null;
  teamSize: TeamSize | undefined;
};

export function aboutReady(a: About): boolean {
  return (
    a.description.trim().length >= MIN_DESCRIPTION && a.place !== null && a.teamSize !== undefined
  );
}

/** Step 1, being filled in: country, what the business does, where it is and how big the team is. */
export function StepAboutForm({
  about,
  onChange,
  onContinue,
  checking,
  needsMoreDetail,
  error,
  descriptionRef,
}: {
  about: About;
  onChange: (next: Partial<About>) => void;
  onContinue: () => void;
  checking: boolean;
  needsMoreDetail: boolean;
  error: unknown;
  descriptionRef: Ref<HTMLTextAreaElement>;
}) {
  const id = useId();
  const ids = {
    country: `${id}-country`,
    description: `${id}-description`,
    hint: `${id}-hint`,
    detail: `${id}-detail`,
  };

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (aboutReady(about) && !checking) onContinue();
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
        <div className="grid gap-2">
          <Label htmlFor={ids.country}>{s1.country}</Label>
          <Select
            value={about.country}
            onValueChange={(v) => onChange({ country: v as CountryCode, place: null })}
          >
            <SelectTrigger id={ids.country} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {COUNTRY_CODES.map((c) => (
                <SelectItem key={c} value={c} className="min-h-10">
                  <span aria-hidden>{COUNTRIES[c].flag}</span> {COUNTRIES[c].name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <PlaceSearch
          key={about.country}
          country={about.country}
          value={about.place}
          onChange={(place) => onChange({ place })}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor={ids.description}>{s1.description}</Label>
        <Textarea
          id={ids.description}
          ref={descriptionRef}
          value={about.description}
          maxLength={600}
          rows={2}
          aria-invalid={needsMoreDetail || undefined}
          aria-describedby={needsMoreDetail ? `${ids.detail} ${ids.hint}` : ids.hint}
          onChange={(e) => onChange({ description: e.target.value })}
        />
        {needsMoreDetail && (
          <p id={ids.detail} role="alert" className="text-sm text-destructive">
            {s1.needsMoreDetail}
          </p>
        )}
        <p id={ids.hint} className="text-[13px] text-muted-foreground">
          {s1.descriptionHint}
        </p>
        <div className="mt-2 grid gap-2 rounded-xl bg-canvas p-3 sm:p-4">
          <p className="text-sm font-medium">{s1.examplesLabel}</p>
          <ul className="grid gap-2 lg:grid-cols-3">
            {en.intake.examples[about.country].map((ex) => (
              <li key={ex} className="flex">
                <button
                  type="button"
                  onClick={() => onChange({ description: ex })}
                  className="w-full rounded-lg border bg-card px-3 py-2 text-left text-[13px] text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {ex}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-2">
        <p className="text-sm font-medium">{s1.teamSize}</p>
        <Segmented
          label={s1.teamSize}
          options={TEAM_SIZES}
          value={about.teamSize}
          onChange={(teamSize) => onChange({ teamSize })}
          className="w-fit"
        />
      </div>

      {error ? <ErrorNote error={error} onRetry={onContinue} /> : null}

      <StepActions>
        <Button type="submit" disabled={!aboutReady(about) || checking}>
          {checking ? s1.checking : s1.continue}
        </Button>
      </StepActions>
    </form>
  );
}
