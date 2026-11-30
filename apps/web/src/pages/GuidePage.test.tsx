import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vite-plus/test';
import { GUIDES } from '@peng/shared/guides';
import { en } from '@/copy/en.ts';
import { renderPage } from '@/test/render.tsx';
import { GuidePage } from './GuidePage.tsx';

const guide = GUIDES.find((g) => g.steps.some((s) => s.example))!;
const PLAN_ID = 'plan_0000000000000001';

async function show(slug = guide.slug, from?: string) {
  const r = await renderPage(<GuidePage slug={slug} from={from} />);
  return r;
}

describe('GuidePage', () => {
  it('shows the guide title as the h1 and every step in order', async () => {
    await show();
    expect(await screen.findByRole('heading', { level: 1, name: guide.title })).toBeInTheDocument();
    const steps = screen.getByRole('list', { name: en.guides.steps });
    expect(steps.querySelectorAll(':scope > li')).toHaveLength(guide.steps.length);
  });
  it('copies an example exactly', async () => {
    const user = userEvent.setup();
    await show();
    await screen.findByRole('heading', { level: 1, name: guide.title });
    const examples = guide.steps.filter((s) => s.example);
    const buttons = screen.getAllByRole('button', { name: en.guides.copy });
    expect(buttons).toHaveLength(examples.length);
    await user.click(buttons[0]!);
    expect(await navigator.clipboard.readText()).toBe(examples[0]!.example);
  });
  it('opens tool links in a new tab safely', async () => {
    await show();
    await screen.findByRole('heading', { level: 1, name: guide.title });
    const link = screen.getAllByRole('link', { name: guide.tools[0]!.name })[0]!;
    expect(link).toHaveAttribute('href', guide.tools[0]!.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
  it('says when it was last checked, as month and year', async () => {
    await show();
    const when = new Intl.DateTimeFormat('en-CA', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${guide.checkedOn}T00:00:00Z`));
    expect(await screen.findByText(en.guides.checked(when))).toBeInTheDocument();
  });
  it('an unknown slug says so and links to all guides', async () => {
    await show('not-a-guide');
    expect(await screen.findByText(en.guides.notFound)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: en.guides.all })).toHaveAttribute('href', '/guides');
  });
  it('shows a back link only for a valid plan id', async () => {
    await show(guide.slug, 'abc');
    await screen.findByRole('heading', { level: 1, name: guide.title });
    expect(screen.queryByRole('link', { name: en.guides.back })).not.toBeInTheDocument();
  });
  it('links back to the plan it came from', async () => {
    await show(guide.slug, PLAN_ID);
    expect(await screen.findByRole('link', { name: en.guides.back })).toHaveAttribute(
      'href',
      `/plan/${PLAN_ID}`,
    );
  });
});
