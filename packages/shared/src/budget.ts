import { estimateYearlyCost, type CostRules } from './cost/core.ts';
import type { Budget, Hours, PlanRole } from './schemas.ts';

export interface BudgetPick {
  role: PlanRole;
  hours: Hours;
  /** Yearly cost including employer costs. */
  yearly: number;
}

export interface BudgetFit {
  fits: BudgetPick[];
  later: PlanRole[];
  noWage: PlanRole[];
  totalYearly: number;
  budgetYearly: number;
  /** The cheapest part-time hire among roles with wages, for the "nothing fits" message. */
  cheapest: BudgetPick | null;
}

/**
 * Fill a budget in rank order. Each role is tried at its suggested hours, then part-time.
 * A role that doesn't fit goes to `later`, and the scan keeps going so cheaper roles can still fit.
 */
export function fitBudget(
  roles: PlanRole[],
  budget: Budget,
  regionCode: string,
  rules: CostRules,
): BudgetFit {
  const budgetYearly = Math.round(budget.period === 'month' ? budget.amount * 12 : budget.amount);
  const cost = (role: PlanRole, hours: Hours) =>
    role.wage ? estimateYearlyCost(role.wage, hours, regionCode, rules) : null;

  const fits: BudgetPick[] = [];
  const later: PlanRole[] = [];
  const noWage: PlanRole[] = [];
  let totalYearly = 0;
  let cheapest: BudgetPick | null = null;

  for (const role of roles) {
    const part = cost(role, 'part');
    if (!part) {
      noWage.push(role);
      continue;
    }
    if (!cheapest || part.total < cheapest.yearly) {
      cheapest = { role, hours: 'part', yearly: part.total };
    }
    const options: Hours[] = role.suggestedHours === 'full' ? ['full', 'part'] : ['part'];
    const pick = options
      .map((hours) => ({
        role,
        hours,
        yearly: (hours === 'part' ? part : cost(role, hours))!.total,
      }))
      .find((p) => totalYearly + p.yearly <= budgetYearly);
    if (pick) {
      fits.push(pick);
      totalYearly += pick.yearly;
    } else {
      later.push(role);
    }
  }

  return { fits, later, noWage, totalYearly, budgetYearly, cheapest };
}
