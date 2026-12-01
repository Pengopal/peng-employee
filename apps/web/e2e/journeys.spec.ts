import { expect, test, type Page } from '@playwright/test';
import { en } from '../src/copy/en.ts';
import { mockApi } from './mock-api.ts';

const s1 = en.intake.step1;

async function fillIntake(page: Page) {
  await page.goto('/plan/new');
  await expect(page.getByRole('combobox', { name: s1.country })).toContainText('Canada');
  await page.getByLabel(s1.description).fill('A bakery and café. We bake bread every morning.');
  await page.getByRole('combobox', { name: s1.place }).fill('hal');
  await page.getByRole('option', { name: /Halifax/ }).click();
  await page.getByText(en.intake.teamSizes['2-5'], { exact: true }).click();
  await page.getByRole('button', { name: s1.continue }).click();
  await expect(page.getByText('Retail bakeries')).toBeVisible();
  await page.getByRole('button', { name: en.intake.step2.yes }).click();
}

const makePlan = (page: Page) => page.getByRole('button', { name: en.intake.step3.submit }).click();

test('landing page → "Make a hiring plan" opens the form', async ({ page }) => {
  await mockApi(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: en.landing.hero.title })).toBeVisible();
  await expect(page.getByRole('article', { name: 'Bakers' })).toBeVisible();
  await page.getByRole('link', { name: en.landing.cta }).first().click();
  await expect(page).toHaveURL(/\/plan\/new$/);
  await expect(page.getByRole('heading', { level: 1, name: en.intake.title })).toBeVisible();
});

test('bakery in Halifax → confirm industry → ranked plan → toggle part-time → share link opens the same plan', async ({
  page,
  context,
}) => {
  await mockApi(page);
  await fillIntake(page);
  await makePlan(page);

  await expect(page).toHaveURL(/\/plan\/p_e2e0x+$/);
  await expect(page.getByRole('heading', { level: 1, name: en.plan.title })).toBeVisible();
  await expect(page.getByRole('heading', { name: en.plan.tiers.first })).toBeVisible();

  const bakers = page.getByRole('article', { name: 'Bakers' });
  const cost = bakers.getByText(/^~\$[\d,]+ a year$/);
  const fullTime = await cost.textContent();
  await bakers.getByText(en.plan.part, { exact: true }).click();
  await expect(cost).not.toHaveText(fullTime!);

  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: en.plan.share }).click();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toMatch(/\/plan\/p_e2e0x+$/);

  const other = await context.newPage();
  await other.goto(link);
  await expect(other.getByRole('article', { name: 'Bakers' })).toBeVisible();
  await expect(other.getByRole('heading', { name: en.plan.tiers.first })).toBeVisible();
});

test('budget mode with a tiny budget shows the nothing-fits message', async ({ page }) => {
  const { requests } = await mockApi(page);
  await fillIntake(page);
  await page.getByText(en.intake.step3.budget).click();
  await page.getByLabel(en.intake.step3.amount).fill('500');
  await page.getByText(en.intake.step3.perMonth, { exact: true }).click();
  await makePlan(page);

  await expect(page.getByText(/Your budget does not cover any of these roles yet/)).toBeVisible();
  await expect(page.getByRole('region', { name: en.plan.budget.later })).toBeVisible();
  expect(requests[0]).toMatchObject({ mode: 'budget', budget: { amount: 500, period: 'month' } });
});

test('the plan suggests AI guides, and a guide links back to the plan', async ({ page }) => {
  await mockApi(page);
  await fillIntake(page);
  await makePlan(page);
  await page.getByRole('tab', { name: en.plan.tabs.guides }).click();
  const section = page.getByRole('region', { name: en.guides.section });
  await expect(section.getByRole('article').first()).toBeVisible();
  expect(await section.getByRole('article').count()).toBeGreaterThanOrEqual(3);
  await section.getByRole('link', { name: en.guides.open }).first().click();
  await expect(page).toHaveURL(/\/guides\/[a-z0-9-]+\?from=p_e2e0x+$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: en.guides.back }).click();
  await expect(page).toHaveURL(/\/plan\/p_e2e0x+$/);
  await expect(page.getByRole('heading', { level: 1, name: en.plan.title })).toBeVisible();
});

test('print includes every plan tab and restores closed details afterward', async ({ page }) => {
  await mockApi(page);
  await fillIntake(page);
  await makePlan(page);
  const details = page.getByRole('article', { name: 'Bakers' }).locator('details').last();
  await expect(details).not.toHaveAttribute('open');
  await expect(page.getByRole('heading', { name: en.plan.tiers.next })).toHaveCount(0);
  await page.getByRole('tab', { name: en.plan.tabs.guides }).waitFor();
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('heading', { name: en.plan.tiers.next })).toBeVisible();
  await expect(page.getByRole('heading', { name: en.plan.tiers.grow })).toBeVisible();
  await expect(page.getByRole('heading', { name: en.plan.costs.title })).toBeVisible();
  await expect(page.getByRole('heading', { name: en.guides.section })).toBeVisible();
  await expect(details).toHaveAttribute('open');
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(details).not.toHaveAttribute('open');
  await expect(page.getByRole('heading', { name: en.plan.tiers.next })).toHaveCount(0);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });

  // 320 px too: fonts differ between machines, so 375 alone can pass locally and fail in CI.
  for (const width of [375, 320]) {
    test(`landing page fits a ${width} px screen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      await mockApi(page);
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      await expect(page.getByRole('link', { name: en.landing.cta }).first()).toBeInViewport();
    });
  }

  for (const width of [375, 320]) {
    for (const path of ['/guides', '/guides/take-orders-on-whatsapp-business']) {
      test(`${path} fits a ${width} px screen`, async ({ page }) => {
        await page.setViewportSize({ width, height: 812 });
        await mockApi(page);
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByRole('article').first()).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }

  for (const width of [375, 320]) {
    test(`mobile viewport ${width} px completes the flow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      await mockApi(page);
      await fillIntake(page);
      await makePlan(page);
      await expect(page.getByRole('heading', { level: 1, name: en.plan.title })).toBeVisible();
      await expect(page.getByRole('button', { name: en.plan.share })).toBeInViewport();
      await expect(page.getByRole('button', { name: en.plan.print })).toBeInViewport();
      await expect(page.getByRole('link', { name: en.app.startOver })).toBeInViewport();
      await page.getByRole('tab', { name: en.plan.tabs.costs }).click();
      await expect(page.getByRole('heading', { name: en.plan.costs.title })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
