import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { describe, expect, it } from 'vite-plus/test';
import { en } from '@/copy/en.ts';
import { routeTree } from './router.tsx';

async function open(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  await router.load();
}

describe('routes', () => {
  it('/ is the landing page', async () => {
    await open('/');
    expect(
      await screen.findByRole('heading', { level: 1, name: en.landing.hero.title }),
    ).toBeInTheDocument();
  });

  it('/plan/new is the form, not a saved plan called "new"', async () => {
    await open('/plan/new');
    expect(
      await screen.findByRole('heading', { level: 1, name: en.intake.title }),
    ).toBeInTheDocument();
  });

  it('/guides lists the AI guides', async () => {
    await open('/guides');
    expect(
      await screen.findByRole('heading', { level: 1, name: en.guides.title }),
    ).toBeInTheDocument();
  });

  it('/guides/<slug> opens one guide', async () => {
    await open('/guides/reply-to-google-reviews');
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(/Google review/);
  });
});
