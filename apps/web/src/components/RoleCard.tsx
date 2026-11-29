import type { CostRules, CountryCode, Hours, PlanRole } from '@peng/shared';
import { estimateYearlyCost } from '@peng/shared';
import { Disclosure } from '@/components/Disclosure.tsx';
import { Segmented } from '@/components/Segmented.tsx';
import { en } from '@/copy/en.ts';
import { formatMoney, formatWageLine } from '@/format.ts';

const p = en.plan;
const HOURS = [
  { value: 'full', label: p.full },
  { value: 'part', label: p.part },
] as const;

/** Yearly cost of one role at the given hours, or null when there is no wage or no cost rules. */
export function roleCost(
  role: PlanRole,
  hours: Hours,
  regionCode: string,
  rules: CostRules | undefined,
): number | null {
  if (!role.wage || !rules) return null;
  return estimateYearlyCost(role.wage, hours, regionCode, rules)?.total ?? null;
}

/**
 * One role in the plan: why (from the AI, plain text), the local wage range, the yearly cost estimate with
 * a Full/Part switch that recalculates in the browser, and the codes and sources behind "Details".
 */
export function RoleCard({
  n,
  role,
  country,
  regionCode,
  rules,
  hours,
  onHours,
  dataVersion,
}: {
  n: number;
  role: PlanRole;
  country: CountryCode;
  regionCode: string;
  rules: CostRules | undefined;
  hours: Hours;
  onHours: (h: Hours) => void;
  dataVersion: string;
}) {
  const wage = role.wage;
  const line = wage ? formatWageLine(wage, country) : null;
  const cost = roleCost(role, hours, regionCode, rules);

  return (
    <article
      aria-label={role.title}
      className="grid gap-3 rounded-lg border bg-card p-4 break-inside-avoid sm:p-5"
    >
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden
          className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-[13px] font-semibold"
          data-numeric
        >
          {n}
        </span>
        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em]">{role.title}</h3>
      </div>

      {role.reason && (
        <p className="text-[15px]">
          <span className="font-medium">{p.why}</span> <span>{role.reason}</span>
        </p>
      )}

      {line ? (
        <div className="grid gap-0.5 text-sm">
          <p>
            <span className="text-muted-foreground">{p.wage}: </span>
            <span className="font-medium" data-numeric>
              {line.text}
            </span>{' '}
            <span className="text-muted-foreground">
              (<span>{line.caption}</span>)
            </span>
          </p>
          <p className="text-[13px] text-muted-foreground">
            {p.geo(wage!.geoLevel, wage!.geoName)}
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{p.noWage}</p>
      )}

      {line && rules && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-muted px-3 py-2.5">
          <p className="grid">
            <span className="text-[13px] text-muted-foreground">{p.estimate}</span>
            <span className="text-lg font-semibold" data-numeric>
              {cost !== null ? p.costPerYear(formatMoney(cost, country)) : '—'}
            </span>
          </p>
          <Segmented label={p.hours} options={HOURS} value={hours} onChange={onHours} size="sm" />
        </div>
      )}

      <div className="grid gap-2">
        <Disclosure summary={p.whatTheyDo}>
          <p className="text-muted-foreground">{role.whatTheyDo}</p>
        </Disclosure>
        <Disclosure summary={p.details}>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-muted-foreground">
            <dt>{p.occupationCode}</dt>
            <dd className="font-mono">{role.code}</dd>
            {wage && (
              <>
                <dt>{p.source}</dt>
                <dd>{wage.source}</dd>
                <dt>{p.refPeriod}</dt>
                <dd>{wage.refPeriod}</dd>
                <dt>{p.wageArea}</dt>
                <dd>{wage.geoName}</dd>
              </>
            )}
            <dt>{p.dataVersion}</dt>
            <dd className="font-mono">{dataVersion}</dd>
          </dl>
        </Disclosure>
      </div>
    </article>
  );
}
