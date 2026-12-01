import { useEffect } from 'react';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { api, ApiError } from '@/api/client.ts';
import { en } from '@/copy/en.ts';
import { bakeryMatch, caPlan, halifax } from '@/test/fixtures.ts';
import { renderPage } from '@/test/render.tsx';
import { IntakePage } from './IntakePage.tsx';

vi.mock('@/api/client.ts', async (importOriginal) => {
  const real = await importOriginal<typeof import('@/api/client.ts')>();
  return {
    ...real,
    api: { matchIndustry: vi.fn(), createPlan: vi.fn(), getPlan: vi.fn(), searchPlaces: vi.fn() },
  };
});

// The real widget loads a script from Cloudflare; in tests it hands over a token at once.
vi.mock('@/components/Turnstile.tsx', () => ({
  Turnstile: ({ onToken }: { onToken: (t: string) => void }) => {
    useEffect(() => onToken('test-token'), [onToken]);
    return null;
  },
}));

const s1 = en.intake.step1;
const s2 = en.intake.step2;
const s3 = en.intake.step3;

function setLanguage(lang: string) {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue([lang]);
  vi.spyOn(navigator, 'language', 'get').mockReturnValue(lang);
}

beforeEach(() => {
  setLanguage('en-CA');
  vi.mocked(api.searchPlaces).mockResolvedValue([halifax]);
  vi.mocked(api.matchIndustry).mockResolvedValue(bakeryMatch);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.mocked(api.searchPlaces).mockReset();
  vi.mocked(api.matchIndustry).mockReset();
  vi.mocked(api.createPlan).mockReset();
});

async function fillStep1(
  user: ReturnType<typeof userEvent.setup>,
  description = 'A bakery and café in Halifax',
) {
  await user.type(screen.getByLabelText(s1.description), description);
  await user.type(screen.getByRole('combobox', { name: s1.place }), 'hal');
  await user.click(await screen.findByRole('option', { name: /Halifax/ }));
  await user.click(screen.getByRole('radio', { name: en.intake.teamSizes['2-5'] }));
}

async function toStep3(user: ReturnType<typeof userEvent.setup>) {
  await fillStep1(user);
  await user.click(screen.getByRole('button', { name: s1.continue }));
  await user.click(await screen.findByRole('button', { name: s2.yes }));
}

describe('IntakePage', () => {
  it('country picker defaults from navigator.language region (en-GB → GB), else CA', async () => {
    setLanguage('en-GB');
    const { unmount } = await renderPage(<IntakePage />);
    expect(screen.getByRole('combobox', { name: s1.country })).toHaveTextContent('United Kingdom');
    unmount();
    setLanguage('fr-FR');
    await renderPage(<IntakePage />);
    expect(screen.getByRole('combobox', { name: s1.country })).toHaveTextContent('Canada');
  });

  it('changing country clears place and swaps the 3 example descriptions', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    for (const ex of en.intake.examples.CA)
      expect(screen.getByRole('button', { name: ex })).toBeInTheDocument();
    await user.type(screen.getByRole('combobox', { name: s1.place }), 'hal');
    await user.click(await screen.findByRole('option', { name: /Halifax/ }));
    expect(screen.getByRole('combobox', { name: s1.place })).toHaveValue('Halifax, Nova Scotia');

    await user.click(screen.getByRole('combobox', { name: s1.country }));
    await user.click(await screen.findByRole('option', { name: /United States/ }));

    expect(screen.getByRole('combobox', { name: s1.place })).toHaveValue('');
    for (const ex of en.intake.examples.US)
      expect(screen.getByRole('button', { name: ex })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: en.intake.examples.CA[0] }),
    ).not.toBeInTheDocument();
  });

  it('an example fills the description', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await user.click(screen.getByRole('button', { name: en.intake.examples.CA[1] }));
    expect(screen.getByLabelText(s1.description)).toHaveValue(en.intake.examples.CA[1]);
  });

  it('Continue disabled until description ≥10 chars, a place is chosen and a team size is picked', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    const go = screen.getByRole('button', { name: s1.continue });
    expect(go).toBeDisabled();
    await user.type(screen.getByLabelText(s1.description), 'A bakery');
    await user.type(screen.getByRole('combobox', { name: s1.place }), 'hal');
    await user.click(await screen.findByRole('option', { name: /Halifax/ }));
    await user.click(screen.getByRole('radio', { name: en.intake.teamSizes['1'] }));
    expect(go).toBeDisabled(); // 8 characters
    await user.type(screen.getByLabelText(s1.description), ' shop');
    expect(go).toBeEnabled();
  });

  it('place autocomplete queries the selected country after 2 chars', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await user.type(screen.getByRole('combobox', { name: s1.place }), 'h');
    await new Promise((r) => setTimeout(r, 400));
    expect(api.searchPlaces).not.toHaveBeenCalled();
    await user.type(screen.getByRole('combobox', { name: s1.place }), 'a');
    await waitFor(() => expect(api.searchPlaces).toHaveBeenCalledWith('CA', 'ha'));
  });

  it('shows "Sounds like: <title>" with Yes and "Not quite?" alternatives', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await fillStep1(user);
    await user.click(screen.getByRole('button', { name: s1.continue }));
    expect(api.matchIndustry).toHaveBeenCalledWith({
      country: 'CA',
      description: 'A bakery and café in Halifax',
    });
    expect(await screen.findByText(s2.soundsLike)).toBeInTheDocument();
    expect(screen.getByText('Retail bakeries')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: s2.yes })).toBeInTheDocument();
    await user.click(screen.getByText(s2.notQuite(2)));
    const alt = screen.getByText('Limited-service eating places').closest('li')!;
    expect(within(alt).getByText(/order and pay before eating/)).toBeInTheDocument();
    await user.click(within(alt).getByRole('button', { name: s2.pick }));
    expect(screen.getByRole('radio', { name: new RegExp(s3.ranked) })).toBeInTheDocument();
  });

  it('needsMoreDetail keeps the user on step 1 with the ask-for-detail message', async () => {
    vi.mocked(api.matchIndustry).mockResolvedValue({
      needsMoreDetail: true,
      top: null,
      alternatives: [],
    });
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await fillStep1(user, 'stuff and things');
    await user.click(screen.getByRole('button', { name: s1.continue }));
    expect(await screen.findByText(s1.needsMoreDetail)).toBeInTheDocument();
    expect(screen.queryByText(s2.soundsLike)).not.toBeInTheDocument();
    expect(screen.getByLabelText(s1.description)).toHaveFocus();
  });

  it('a second Continue clears the ask-for-detail message', async () => {
    vi.mocked(api.matchIndustry).mockResolvedValueOnce({
      needsMoreDetail: true,
      top: null,
      alternatives: [],
    });
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await fillStep1(user, 'stuff and things');
    await user.click(screen.getByRole('button', { name: s1.continue }));
    await screen.findByText(s1.needsMoreDetail);
    vi.mocked(api.matchIndustry).mockReturnValueOnce(new Promise(() => {}));
    await user.click(screen.getByRole('button', { name: s1.continue }));
    expect(screen.queryByText(s1.needsMoreDetail)).not.toBeInTheDocument();
  });

  it('ranked is default; budget reveals amount + month/year in the country currency', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await toStep3(user);
    expect(screen.getByRole('radio', { name: new RegExp(s3.ranked) })).toBeChecked();
    expect(screen.queryByLabelText(s3.amount)).not.toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: new RegExp(s3.budget) }));
    expect(screen.getByLabelText(s3.amount)).toBeInTheDocument();
    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: s3.perMonth })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: s3.perYear })).toBeChecked();
  });

  it('focuses the active step and lets the owner go back without losing business answers', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await toStep3(user);
    expect(screen.getByRole('heading', { name: s3.title })).toHaveFocus();
    expect(screen.queryByRole('textbox', { name: s1.description })).toBeNull();
    await user.click(screen.getByRole('radio', { name: new RegExp(s3.budget) }));
    await user.type(screen.getByLabelText(s3.amount), '40000');
    await user.click(screen.getByRole('button', { name: 'Back to industry' }));
    expect(screen.getByRole('heading', { name: s2.title })).toHaveFocus();
    await user.click(screen.getByRole('button', { name: s2.yes }));
    expect(screen.getByLabelText(s3.amount)).toHaveValue('40000');
    await user.click(screen.getByRole('button', { name: 'Back to industry' }));
    await user.click(screen.getByRole('button', { name: s2.edit }));
    expect(screen.getByRole('heading', { name: s1.title })).toHaveFocus();
    expect(screen.getByLabelText(s1.description)).toHaveValue('A bakery and café in Halifax');
    expect(screen.getByRole('combobox', { name: s1.place })).toHaveValue('Halifax, Nova Scotia');
  });

  it('submit sends the plan request and goes to the plan page', async () => {
    vi.mocked(api.createPlan).mockResolvedValue(caPlan);
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await toStep3(user);
    await user.click(screen.getByRole('radio', { name: new RegExp(s3.budget) }));
    await user.type(screen.getByLabelText(s3.amount), '40,000');
    await user.click(screen.getByRole('button', { name: s3.submit }));
    expect(await screen.findByText(`plan page ${caPlan.id}`)).toBeInTheDocument();
    expect(api.createPlan).toHaveBeenCalledWith({
      country: 'CA',
      description: 'A bakery and café in Halifax',
      placeId: halifax.id,
      teamSize: '2-5',
      industryCode: '311811',
      mode: 'budget',
      budget: { amount: 40000, period: 'year' },
      turnstileToken: 'test-token',
    });
  });

  it('submit shows progress messages in order', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.mocked(api.createPlan).mockReturnValue(new Promise(() => {}));
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await renderPage(<IntakePage />);
    await toStep3(user);
    await user.click(screen.getByRole('button', { name: s3.submit }));
    const [a, b, c] = en.intake.progress;
    expect(await screen.findByText(a!)).toBeInTheDocument();
    expect(screen.queryByText(b!)).not.toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(2500));
    expect(screen.getByText(b!)).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(2500));
    expect(screen.getByText(c!)).toBeInTheDocument();
    vi.useRealTimers();
  });

  it.each([
    [429, en.errors.tooMany, false],
    [403, en.errors.notPerson, false],
    [500, en.errors.generic, true],
  ])('%i → its message (retry and reference shown: %s)', async (status, message, retry) => {
    vi.mocked(api.createPlan).mockRejectedValue(new ApiError(status, 'req-42'));
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await toStep3(user);
    await user.click(screen.getByRole('button', { name: s3.submit }));
    expect(await screen.findByText(message)).toBeInTheDocument();
    if (retry) {
      expect(screen.getByText(`${en.errors.reference}: req-42`)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: en.errors.tryAgain })).toBeInTheDocument();
    }
  });

  it('no industry code visible unless Details opened', async () => {
    const user = userEvent.setup();
    await renderPage(<IntakePage />);
    await fillStep1(user);
    await user.click(screen.getByRole('button', { name: s1.continue }));
    await screen.findByText('Retail bakeries');
    expect(screen.getByText('311811')).not.toBeVisible();
    await user.click(screen.getByText(s2.details));
    expect(screen.getByText('311811')).toBeVisible();
  });

  it('renders description text as plain text (no HTML injection)', async () => {
    const user = userEvent.setup();
    const { container } = await renderPage(<IntakePage />);
    const evil = '<img src=x onerror=alert(1)> bakery shop';
    await fillStep1(user, evil);
    await user.click(screen.getByRole('button', { name: s1.continue }));
    expect(await screen.findByText(`“${evil}”`)).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });
});
