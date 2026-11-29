import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { IntakePage } from './pages/IntakePage.tsx';
import { PlanPage } from './pages/PlanPage.tsx';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="bottom-center" />
    </>
  ),
});

const intakeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IntakePage,
});

const planRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/plan/$id',
  component: function PlanRoute() {
    const { id } = planRoute.useParams();
    return <PlanPage id={id} />;
  },
});

export const routeTree = rootRoute.addChildren([intakeRoute, planRoute]);
export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
