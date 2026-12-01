import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { COST_RULES, estimateYearlyCost, type Hours, type Plan, type PlanRole } from '@peng/shared';
import { guideCandidates } from '@peng/shared/guides';
import { api, ApiError } from '@/api/client.ts';
import { en } from '@/copy/en.ts';
import { formatMoney } from '@/format.ts';
import { caPlan, gbPlan, usPlan } from '@/test/fixtures.ts';
import { renderPage } from '@/test/render.tsx';
import { PlanPage } from './PlanPage.tsx';

vi.mock('@/api/client.ts', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/api/client.ts')>();
  return {
    ...real,
    api: { matchIndustry: vi.fn(), createPlan: vi.fn(), getPlan: vi.fn(), searchPlaces: vi.fn() },
  };
});

const p = en.plan;
const rules = COST_RULES.CA!;

function yearly(role: PlanRole, hours: Hours): number {
  return estimateYearlyCost(role.wage!, hours, caPlan.location.regionCode, rules)!.total;
}
const cost = (role: PlanRole, hours: Hours) =>
  p.costPerYear(formatMoney(yearly(role, hours), 'CA'));
const role = (title: string) => caPlan.roles.find((r) => r.title === title)!;
const card = (title: string) => screen.getByRole('article', { name: title });
const openTab = async (name: string) => userEvent.click(await screen.findByRole('tab', { name }));

async function show(plan: Plan) {
  vi.mocked(api.getPlan).mockResolvedValue(plan);
  const r = await renderPage(<PlanPage id={plan.id} />);
  await screen.findByRole('heading', { level: 1, name: p.title });
  return r;
}

afterEach(() => vi.mocked(api.getPlan).mockReset());

describe('PlanPage', () => {
  it('ranked: opens on the first roles and moves between tiers with the keyboard', async () => {
    const user = userEvent.setup();
    await show(caPlan);
    const first = screen.getByRole('tab', { name: p.tiers.first, selected: true });
    expect(card('Bakers')).toBeVisible();
    expect(screen.queryByRole('article', { name: 'Food counter attendants' })).toBeNull();
    await user.click(within(card('Bakers')).getByRole('radio', { name: p.part }));
    first.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: p.tiers.next, selected: true })).toHaveFocus();
    expect(card('Food counter attendants')).toBeVisible();
    expect(card('Cooks')).toBeVisible();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: p.tiers.grow, selected: true })).toHaveFocus();
    expect(card('Food service supervisors')).toBeVisible();
    await openTab(p.tiers.first);
    expect(within(card('Bakers')).getByRole('radio', { name: p.part })).toBeChecked();
  });

  it('card: reason, low · median · high, geo label, "Estimate" cost', async () => {
    await show(caPlan);
    const c = within(card('Bakers'));
    expect(c.getByText(role('Bakers').reason!)).toBeInTheDocument();
    expect(c.getByText('$17.00 – $17.00 – $25.70 /hr')).toBeInTheDocument();
    expect(c.getByText(p.wageRange)).toBeInTheDocument();
    expect(c.getByText(p.geo('area', 'Halifax'))).toBeInTheDocument();
    expect(c.getByText(p.estimate)).toBeInTheDocument();
    expect(c.getByText(cost(role('Bakers'), 'full'))).toBeInTheDocument();
  });

  it('Full/Part toggle recalculates with no network call', async () => {
    const user = userEvent.setup();
    await show(caPlan);
    const c = within(card('Bakers'));
    await user.click(c.getByRole('radio', { name: p.part }));
    expect(c.getByText(cost(role('Bakers'), 'part'))).toBeInTheDocument();
    expect(c.queryByText(cost(role('Bakers'), 'full'))).not.toBeInTheDocument();
    expect(api.getPlan).toHaveBeenCalledTimes(1);
  });

  it('total sums the "first" tier only', async () => {
    const user = userEvent.setup();
    await show(caPlan);
    expect(
      screen.getByText(p.totalFirst(1, formatMoney(yearly(role('Bakers'), 'full'), 'CA'))),
    ).toBeInTheDocument();
    await user.click(within(card('Bakers')).getByRole('radio', { name: p.part }));
    expect(
      screen.getByText(p.totalFirst(1, formatMoney(yearly(role('Bakers'), 'part'), 'CA'))),
    ).toBeInTheDocument();
  });

  it('budget: Fits / When you have more room + summary bar', async () => {
    await show({ ...caPlan, mode: 'budget', budget: { amount: 50000, period: 'year' } });
    const fits = screen.getByRole('region', { name: p.budget.fits });
    expect(
      within(fits)
        .getAllByRole('article')
        .map((a) => a.getAttribute('aria-label')),
    ).toEqual(['Bakers']);
    await openTab(p.budget.later);
    const later = screen.getByRole('region', { name: p.budget.later });
    expect(
      within(later)
        .getAllByRole('article')
        .map((a) => a.getAttribute('aria-label')),
    ).toEqual(['Food counter attendants', 'Cooks', 'Food service supervisors']);
    expect(
      screen.getByText(
        p.budget.summary(
          formatMoney(yearly(role('Bakers'), 'full'), 'CA'),
          formatMoney(50000, 'CA'),
        ),
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: p.tiers.first })).not.toBeInTheDocument();
  });

  it('budget too small: nothing-fits message naming cheapest role and cost', async () => {
    await show({ ...caPlan, mode: 'budget', budget: { amount: 1000, period: 'month' } });
    expect(
      screen.getByText(
        p.budget.nothingFits(
          'Bakers',
          p.part.toLowerCase(),
          formatMoney(yearly(role('Bakers'), 'part'), 'CA'),
        ),
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: p.budget.fits })).not.toBeInTheDocument();
  });

  it('wage null: "No wage data published", excluded from totals', async () => {
    const plan: Plan = {
      ...caPlan,
      roles: caPlan.roles.map((r) => (r.tier === 'first' ? { ...r, wage: null } : r)),
    };
    await show(plan);
    expect(within(card('Bakers')).getByText(p.noWage)).toBeInTheDocument();
    expect(within(card('Bakers')).queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.queryByText(/^Total for/)).not.toBeInTheDocument();
  });

  it('degraded: AI-busy note, no tier headings', async () => {
    await show({
      ...caPlan,
      degraded: true,
      roles: caPlan.roles.map((r) => ({ ...r, tier: null, reason: null })),
    });
    expect(screen.getByText(p.degraded)).toBeInTheDocument();
    for (const t of Object.values(p.tiers))
      expect(screen.queryByRole('heading', { name: t })).not.toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });

  it('cost explainer lists rules.included and rules.notIncluded and rules.notes', async () => {
    await show(caPlan);
    await openTab('Costs');
    const ex = screen.getByRole('region', { name: p.costs.title });
    for (const line of [...rules.included, ...rules.notIncluded, ...rules.notes]) {
      expect(within(ex).getByText(line)).toBeInTheDocument();
    }
  });

  it('Details: occupation code, source, ref period, data version', async () => {
    const user = userEvent.setup();
    await show(caPlan);
    const c = within(card('Bakers'));
    expect(c.getByText('63202')).not.toBeVisible();
    await user.click(c.getByText(p.details));
    expect(c.getByText('63202')).toBeVisible();
    expect(c.getByText('Job Bank wages (LFS)')).toBeVisible();
    expect(c.getByText('2024-2025')).toBeVisible();
    expect(c.getByText(caPlan.dataVersion)).toBeVisible();
  });

  it('Save & share copies /plan/:id', async () => {
    const user = userEvent.setup();
    await show(caPlan);
    await user.click(screen.getByRole('button', { name: p.share }));
    await expect(navigator.clipboard.readText()).resolves.toBe(
      `${window.location.origin}/plan/${caPlan.id}`,
    );
  });

  it('unknown id → not found + Start over', async () => {
    vi.mocked(api.getPlan).mockRejectedValue(new ApiError(404, 'req-1'));
    await renderPage(<PlanPage id="p_missing0" />);
    expect(await screen.findByText(en.errors.notFound)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: en.app.startOver })).toHaveAttribute(
      'href',
      '/plan/new',
    );
  });

  it('renders role text as plain text', async () => {
    await show({
      ...caPlan,
      roles: [
        { ...caPlan.roles[0]!, reason: '<b>bold</b> reason', whatTheyDo: '<script>x</script>' },
      ],
    });
    expect(screen.getByText('<b>bold</b> reason')).toBeInTheDocument();
    expect(document.querySelector('main b, main script')).toBeNull();
  });
});

describe('PlanPage, United States', () => {
  const us = COST_RULES.US!;
  const cooks = usPlan.roles[0]!;

  it('dollars per hour, metro-area wage label and US cost', async () => {
    await show(usPlan);
    const c = within(card('Cooks, Restaurant'));
    expect(c.getByText('$13.24 – $17.70 – $21.39 /hr')).toBeInTheDocument();
    expect(c.getByText(p.geo('area', 'Austin-Round Rock-San Marcos, TX'))).toBeInTheDocument();
    const total = estimateYearlyCost(cooks.wage!, 'full', 'TX', us)!.total;
    expect(c.getByText(p.costPerYear(formatMoney(total, 'US')))).toBeInTheDocument();
  });

  it('cost explainer shows the US rules', async () => {
    await show(usPlan);
    await openTab('Costs');
    const box = within(screen.getByRole('region', { name: p.costs.title }));
    expect(box.getByText(/Social Security and Medicare/)).toBeInTheDocument();
    expect(box.getByText(/Workers’ compensation/)).toBeInTheDocument();
    expect(box.getByText(p.costs.taxYear(us.taxYear))).toBeInTheDocument();
  });
});

describe('PlanPage, United Kingdom', () => {
  const gb = COST_RULES.GB!;
  const stylists = gbPlan.roles[0]!;

  it('pounds, region-level wage label and UK cost', async () => {
    await show(gbPlan);
    const c = within(card('Hairdressers and barbers'));
    expect(c.getByText(/£12\.71/)).toBeInTheDocument();
    expect(c.getByText(p.geo('region', 'Yorkshire and The Humber'))).toBeInTheDocument();
    const total = estimateYearlyCost(stylists.wage!, 'full', 'E12000003', gb)!.total;
    expect(c.getByText(p.costPerYear(formatMoney(total, 'GB')))).toBeInTheDocument();
    expect(c.getByText(p.costPerYear(formatMoney(total, 'GB'))).textContent).toMatch(/£/);
  });

  it('cost explainer carries the Employment Allowance note', async () => {
    await show(gbPlan);
    await openTab('Costs');
    const box = within(screen.getByRole('region', { name: p.costs.title }));
    expect(box.getByText(/Employment Allowance/)).toBeInTheDocument();
    expect(box.getByText(/Employer National Insurance/)).toBeInTheDocument();
  });

  describe('AI guides', () => {
    const guide = guideCandidates('CA', 'food-drink')[0]!;
    const withGuides: Plan = {
      ...caPlan,
      guides: [
        { slug: guide.slug, why: 'You take orders by message.' },
        { slug: 'removed-guide', why: null },
      ],
    };
    it('shows known guides in their own section, skipping removed ones', async () => {
      await show(withGuides);
      await openTab('AI guides');
      const section = await screen.findByRole('region', { name: en.guides.section });
      expect(await within(section).findAllByRole('article')).toHaveLength(1);
      expect(within(section).getByText('You take orders by message.')).toBeInTheDocument();
      expect(within(section).getByRole('link', { name: en.guides.open })).toHaveAttribute(
        'href',
        `/guides/${guide.slug}?from=${caPlan.id}`,
      );
    });
    it('a plan with no guides has no guides section', async () => {
      await show({ ...caPlan, guides: [] });
      expect(screen.queryByRole('tab', { name: 'AI guides' })).not.toBeInTheDocument();
      expect(screen.queryByRole('region', { name: en.guides.section })).not.toBeInTheDocument();
    });
  });
});
