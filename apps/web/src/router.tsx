import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import { Toaster } from 'sonner';
import { IntakePage } from './pages/IntakePage.tsx';
import { LandingPage } from './pages/LandingPage.tsx';
import { PlanPage } from './pages/PlanPage.tsx';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="bottom-center" />
    </>
  ),
});

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

/** The form. A fixed path wins over `/plan/$id`, and plan ids are 21 characters, so "new" is never a plan. */
const intakeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/plan/new',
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

export const routeTree = rootRoute.addChildren([landingRoute, intakeRoute, planRoute]);
export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
