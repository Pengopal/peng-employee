import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { en } from '../src/copy/en.ts';
import { gbPlan, usBudgetPlan } from '../src/test/fixtures.ts';
import { mockApi } from './mock-api.ts';

/**
 * README screenshots (plan Task 19), saved to docs/images. Opt-in, so CI does not rewrite them:
 *
 *   $env:SCREENSHOTS = '1'; $env:PW_CHANNEL = 'msedge'; pnpm --filter @peng/web test:e2e screenshots
 *
 * The API is mocked with the test fixtures (real published wages, made-up reasons).
 */
const out = (name: string) =>
  fileURLToPath(new URL(`../../../docs/images/${name}.png`, import.meta.url));

test.skip(!process.env.SCREENSHOTS, 'Set SCREENSHOTS=1 to refresh the README screenshots');
test.use({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 });

const s1 = en.intake.step1;

async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(0, 0);
}

async function fillBusiness(page: Page) {
  await page.goto('/plan/new');
  await page
    .getByLabel(s1.description)
    .fill('A bakery and café. We bake bread every morning and sell coffee and lunch.');
  await page.getByRole('combobox', { name: s1.place }).fill('hal');
  await page.getByRole('option', { name: /Halifax/ }).click();
  await page.getByText(en.intake.teamSizes['2-5'], { exact: true }).click();
}

test('landing page', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');
  await expect(page.getByRole('article', { name: 'Bakers' })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('landing') });
  await page.screenshot({ path: out('landing-full'), fullPage: true });
});

test('business details, industry match and plan type', async ({ page }) => {
  await mockApi(page);
  await fillBusiness(page);
  await settle(page);
  await page.screenshot({ path: out('intake') });

  await page.getByRole('button', { name: s1.continue }).click();
  await expect(page.getByRole('button', { name: en.intake.step2.yes })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('industry') });

  await page.getByRole('button', { name: en.intake.step2.yes }).click();
  await expect(page.getByRole('button', { name: en.intake.step3.submit })).toBeEnabled();
  await settle(page);
  await page.screenshot({ path: out('plan-type') });
});

test('ranked Canadian plan', async ({ page }) => {
  await mockApi(page);
  await fillBusiness(page);
  await page.getByRole('button', { name: s1.continue }).click();
  await page.getByRole('button', { name: en.intake.step2.yes }).click();
  await page.getByRole('button', { name: en.intake.step3.submit }).click();
  await expect(page.getByRole('heading', { level: 1, name: en.plan.title })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-ca') });
  await page.getByRole('tab', { name: en.plan.tiers.next }).click();
  await settle(page);
  await page.screenshot({ path: out('plan-ca-full'), fullPage: true });

  await page.getByRole('tab', { name: en.plan.tabs.costs }).click();
  await expect(page.getByRole('heading', { name: en.plan.costs.title })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-costs') });

  await page.getByRole('tab', { name: en.plan.tabs.guides }).click();
  await expect(page.getByRole('heading', { name: en.guides.section })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-guides') });
});

test('US plan in budget mode', async ({ page }) => {
  await mockApi(page, [usBudgetPlan]);
  await page.goto(`/plan/${usBudgetPlan.id}`);
  await expect(page.getByRole('region', { name: en.plan.budget.fits })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-us-budget'), fullPage: true });
});

test('UK plan', async ({ page }) => {
  await mockApi(page, [gbPlan]);
  await page.goto(`/plan/${gbPlan.id}`);
  await expect(page.getByRole('heading', { name: en.plan.tiers.first })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-gb'), fullPage: true });
});

test('guide library and guide', async ({ page }) => {
  await mockApi(page);
  await page.goto('/guides');
  await expect(page.getByRole('article').first()).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('guides') });
  await page.goto('/guides/take-orders-on-whatsapp-business');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('guide') });
});
