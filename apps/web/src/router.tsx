import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import {
  GUIDE_AREAS,
  SECTOR_GROUP_IDS,
  type GuideArea,
  type SectorGroup,
} from '@peng/shared/guides/schema';
import { planIdOrUndefined } from './guides/load.ts';
import { GuidePage } from './pages/GuidePage.tsx';
import { GuidesPage, type GuideFilters } from './pages/GuidesPage.tsx';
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

const oneOf = <T extends string>(list: readonly T[], value: unknown): T | undefined =>
  typeof value === 'string' && (list as readonly string[]).includes(value)
    ? (value as T)
    : undefined;

/** All guides. `sector` and `area` filters come from the URL and anything unknown is ignored. */
const guidesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/guides',
  validateSearch: (search: Record<string, unknown>): GuideFilters => ({
    sector: oneOf<SectorGroup>(SECTOR_GROUP_IDS, search.sector),
    area: oneOf<GuideArea>(GUIDE_AREAS, search.area),
  }),
  component: function GuidesRoute() {
    const { sector, area } = guidesRoute.useSearch();
    const navigate = guidesRoute.useNavigate();
    return (
      <GuidesPage
        sector={sector}
        area={area}
        onFilter={(next) => void navigate({ search: next, replace: true })}
      />
    );
  },
});

/** One guide. `from` is the plan the owner came from; anything but a plan id is ignored. */
const guideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/guides/$slug',
  validateSearch: (search: Record<string, unknown>): { from?: string } => ({
    from: planIdOrUndefined(search.from),
  }),
  component: function GuideRoute() {
    const { slug } = guideRoute.useParams();
    const { from } = guideRoute.useSearch();
    return <GuidePage slug={slug} from={from} />;
  },
});

export const routeTree = rootRoute.addChildren([
  landingRoute,
  intakeRoute,
  planRoute,
  guidesRoute,
  guideRoute,
]);
export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
