import { useId } from 'react';
import {
  GUIDE_AREAS,
  SECTOR_GROUP_IDS,
  type Guide,
  type GuideArea,
  type SectorGroup,
} from '@peng/shared/guides/schema';
import { ErrorNote } from '@/components/ErrorNote.tsx';
import { GuideCard } from '@/components/GuideCard.tsx';
import { Shell } from '@/components/Shell.tsx';
import { Label } from '@/components/ui/label.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx';
import { Skeleton } from '@/components/ui/skeleton.tsx';
import { en } from '@/copy/en.ts';
import { useGuides } from '@/guides/load.ts';

const g = en.guides;
const ANY = 'any';

export interface GuideFilters {
  sector?: SectorGroup;
  area?: GuideArea;
}

function Filter<T extends string>({
  label,
  value,
  options,
  labels,
  onChange,
}: {
  label: string;
  value: T | undefined;
  options: readonly T[];
  labels: Record<T, string>;
  onChange: (value: T | undefined) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Select
        value={value ?? ANY}
        onValueChange={(v) => onChange(v === ANY ? undefined : (v as T))}
      >
        <SelectTrigger id={id} className="w-full sm:w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ANY} className="min-h-10">
            {g.filters.any}
          </SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o} className="min-h-10">
              {labels[o]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Every AI guide, filtered by type of business and topic (spec §8). The filters live in the URL. */
export function GuidesPage({
  sector,
  area,
  onFilter,
}: GuideFilters & { onFilter: (next: GuideFilters) => void }) {
  const guides = useGuides();
  // Guides made for the chosen type of business come first, then the ones for everyone, each by priority.
  const own = (guide: Guide) => (sector && guide.sectors.includes(sector) ? 0 : 1);
  const shown = guides.data?.all
    .filter(
      (guide) =>
        (!sector || guide.sectors.includes(sector) || guide.sectors.includes('all')) &&
        (!area || guide.area === area),
    )
    .toSorted((a, b) => own(a) - own(b) || a.priority - b.priority || a.slug.localeCompare(b.slug));

  return (
    <Shell>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-16 sm:px-6 sm:pt-10">
        <div className="grid max-w-3xl gap-2">
          <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.025em] text-balance">
            {g.title}
          </h1>
          <p className="text-pretty text-muted-foreground">{g.lead}</p>
          <p className="text-[13px] text-muted-foreground">{g.note}</p>
        </div>

        <div role="group" aria-label={g.filters.label} className="flex flex-wrap gap-4">
          <Filter
            label={g.filters.sector}
            value={sector}
            options={SECTOR_GROUP_IDS}
            labels={g.sectors}
            onChange={(next) => onFilter({ sector: next, area })}
          />
          <Filter
            label={g.filters.area}
            value={area}
            options={GUIDE_AREAS}
            labels={g.area}
            onChange={(next) => onFilter({ sector, area: next })}
          />
        </div>

        {guides.isPending ? (
          <div className="grid gap-3 md:grid-cols-2" aria-busy="true">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-44 w-full" />
            ))}
          </div>
        ) : guides.isError ? (
          <ErrorNote error={guides.error} onRetry={() => void guides.refetch()} />
        ) : (
          <div className="grid gap-3">
            <p role="status" className="text-sm text-muted-foreground">
              {shown!.length === 0 ? g.none : g.count(shown!.length)}
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {shown!.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} why={null} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
