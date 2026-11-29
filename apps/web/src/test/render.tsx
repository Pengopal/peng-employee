import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';

/**
 * Renders `ui` at `/` (or the given path) inside a QueryClient and a memory router that also has a
 * `/plan/$id` route, so tests can check where a page navigates.
 */
export async function renderPage(ui: ReactNode, path = '/') {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const root = createRootRoute({ component: () => <Outlet /> });
  const index = createRoute({ getParentRoute: () => root, path: '/', component: () => <>{ui}</> });
  const plan = createRoute({
    getParentRoute: () => root,
    path: '/plan/$id',
    component: function PlanStub() {
      const { id } = plan.useParams();
      return <p>plan page {id}</p>;
    },
  });
  const router = createRouter({
    routeTree: root.addChildren([index, plan]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  const result = render(
    <QueryClientProvider client={qc}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  await router.load();
  return { ...result, router, qc };
}
