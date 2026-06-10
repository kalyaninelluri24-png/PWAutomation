import { test, expect } from '@playwright/test';

test('have a title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.screenshot({ path: 'fullpage.png', fullPage: true });
  await expect(page).toHaveTitle(/Playwright/);
})