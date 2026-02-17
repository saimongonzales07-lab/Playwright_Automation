import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
test.describe('Navigation', () => {
  test('should navigate to the correct page', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.click('text=Get started');
    await expect(page).toHaveURL('https://playwright.dev/docs/intro');
  });
});
test ('Main navigation should have correct links', async ({ page }) => {
  //assertions use the Expect API
  await expect(page).toHaveURL('https://playwright.dev/');
});