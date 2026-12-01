import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { COST_RULES, estimateYearlyCost } from '@peng/shared';
import { GUIDES } from '@peng/shared/guides';
import { describe, expect, it } from 'vite-plus/test';
import { en } from '@/copy/en.ts';
import { formatMoney } from '@/format.ts';
import { renderPage } from '@/test/render.tsx';
import { LandingPage } from './LandingPage.tsx';
import { SAMPLE } from './landing/sample.ts';

const l = en.landing;

describe('LandingPage', () => {
  it('leads with the question and sends every call to action to the form', async () => {
    await renderPage(<LandingPage />);
    expect(screen.getByRole('heading', { level: 1, name: l.hero.title })).toBeInTheDocument();
    const ctas = screen.getAllByRole('link', { name: l.cta });
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    for (const a of ctas) expect(a).toHaveAttribute('href', '/plan/new');
  });

  it('has a section for each part of the story, linked from the top bar', async () => {
    await renderPage(<LandingPage />);
    for (const s of [l.how, l.cost, l.guides, l.data, l.privacy]) {
      const region = screen.getByRole('region', { name: s.title });
      expect(region).toHaveAttribute('id', s.id);
      expect(screen.getByRole('link', { name: s.nav })).toHaveAttribute('href', `#${s.id}`);
    }
  });

  it('shows three real AI guides and links to all of them', async () => {
    await renderPage(<LandingPage />);
    const region = screen.getByRole('region', { name: l.guides.title });
    const titles = GUIDES.map((g) => g.title);
    expect(l.guides.examples).toHaveLength(3);
    for (const [i, t] of l.guides.examples.entries()) {
      expect(titles).toContain(t);
      expect(within(region).getByRole('link', { name: t })).toHaveAttribute(
        'href',
        `/guides/${l.guides.slugs[i]}`,
      );
    }
    expect(within(region).getByRole('link', { name: l.guides.all })).toHaveAttribute(
      'href',
      '/guides',
    );
  });

  it('shows a real role card: Halifax bakers at the published Job Bank wage', async () => {
    await renderPage(<LandingPage />);
    const card = within(screen.getByRole('article', { name: 'Bakers' }));
    expect(card.getByText('$17.00 – $17.00 – $25.70 /hr')).toBeInTheDocument();
    const full = estimateYearlyCost(SAMPLE.role.wage!, 'full', 'NS', COST_RULES.CA!)!.total;
    expect(card.getByText(en.plan.costPerYear(formatMoney(full, 'CA')))).toBeInTheDocument();
  });

  it('the sample card switches to part-time like a real plan', async () => {
    const user = userEvent.setup();
    await renderPage(<LandingPage />);
    const card = within(screen.getByRole('article', { name: 'Bakers' }));
    await user.click(card.getByRole('radio', { name: en.plan.part }));
    const part = estimateYearlyCost(SAMPLE.role.wage!, 'part', 'NS', COST_RULES.CA!)!.total;
    expect(card.getByText(en.plan.costPerYear(formatMoney(part, 'CA')))).toBeInTheDocument();
  });

  it('names the official source for each country', async () => {
    await renderPage(<LandingPage />);
    const data = within(screen.getByRole('region', { name: l.data.title }));
    for (const row of l.data.rows) expect(data.getByText(row.source)).toBeInTheDocument();
  });
});
