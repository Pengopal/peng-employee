import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';
import { GUIDES } from '@peng/shared/guides';
import { en } from '@/copy/en.ts';
import { renderPage } from '@/test/render.tsx';
import { GuideCard } from './GuideCard.tsx';

const guide = GUIDES.find((g) => g.cost === 'free-plan')!;

describe('GuideCard', () => {
  it('shows the title, cost and effort labels and the tools', async () => {
    await renderPage(<GuideCard guide={guide} why={null} />);
    const card = screen.getByRole('article', { name: guide.title });
    expect(card).toHaveTextContent(en.guides.cost['free-plan']);
    expect(card).toHaveTextContent(en.guides.effort[guide.effort]);
    expect(card).toHaveTextContent(guide.tools.map((t) => t.name).join(', '));
  });
  it('has no empty "why" paragraph when why is null', async () => {
    await renderPage(<GuideCard guide={guide} why={null} />);
    expect(screen.queryByText(en.plan.why)).not.toBeInTheDocument();
  });
  it('shows why and links to the guide, carrying the plan id', async () => {
    await renderPage(
      <GuideCard
        guide={guide}
        why="You answer the same questions all day."
        from="plan_0000000000000001"
      />,
    );
    expect(screen.getByText('You answer the same questions all day.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: en.guides.open })).toHaveAttribute(
      'href',
      `/guides/${guide.slug}?from=plan_0000000000000001`,
    );
  });
});
