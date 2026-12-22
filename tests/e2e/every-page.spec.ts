import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Add one address per kind of page.
const pages = ['/'];

for (const path of pages) {
  test(`PAGE-01 ${path} loads without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    const response = await page.goto(path, { waitUntil: 'load' });
    expect(response!.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test(`PAGE-02 ${path} never scrolls sideways`, async ({ page, isMobile }) => {
    await page.goto(path);
    for (const width of isMobile ? [360, 390] : [768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(pageWidth, `at ${width}px`).toBeLessThanOrEqual(width);
    }
  });

  test(`A11Y-01 ${path} passes the automatic accessibility check`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
  });
}

test('PAGE-03 an unknown address shows the not found page with a way home', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response!.status()).toBe(404);
  await page.getByRole('link', { name: 'Go to the Home Page' }).click();
  await expect(page).toHaveURL('/');
});
