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
test.use({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });

const s1 = en.intake.step1;

async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
}

test('landing page', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');
  await expect(page.getByRole('article', { name: 'Bakers' })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('landing') });
});

test('intake and industry confirm', async ({ page }) => {
  await mockApi(page);
  await page.goto('/plan/new');
  await page
    .getByLabel(s1.description)
    .fill('A bakery and café. We bake bread every morning and sell coffee and lunch.');
  await page.getByRole('combobox', { name: s1.place }).fill('hal');
  await page.getByRole('option', { name: /Halifax/ }).click();
  await page.getByText(en.intake.teamSizes['2-5'], { exact: true }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle(page);
  await page.screenshot({ path: out('intake') });

  await page.getByRole('button', { name: s1.continue }).click();
  await expect(page.getByRole('button', { name: en.intake.step2.yes })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('industry') });
});

test('ranked Canadian plan', async ({ page }) => {
  await mockApi(page);
  await page.goto('/plan/new');
  await page
    .getByLabel(s1.description)
    .fill('A bakery and café. We bake bread every morning and sell coffee and lunch.');
  await page.getByRole('combobox', { name: s1.place }).fill('hal');
  await page.getByRole('option', { name: /Halifax/ }).click();
  await page.getByText(en.intake.teamSizes['2-5'], { exact: true }).click();
  await page.getByRole('button', { name: s1.continue }).click();
  await page.getByRole('button', { name: en.intake.step2.yes }).click();
  await page.getByRole('button', { name: en.intake.step3.submit }).click();
  await expect(page.getByRole('heading', { level: 1, name: en.plan.title })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('plan-ca') });
  await page.screenshot({ path: out('plan-ca-full'), fullPage: true });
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

test('guide', async ({ page }) => {
  await mockApi(page);
  await page.goto('/guides/take-orders-on-whatsapp-business');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await settle(page);
  await page.screenshot({ path: out('guide') });
});
