import { test, expect } from "@playwright/test";

test("verify multiple options on dropdown", async ({ page }) => {
    await page.goto('YOUR_URL_HERE'); // Add actual URL

    // Select option by value
    await page.locator('#country').selectOption('Antarctica');

    // Validate selected value
    await expect(page.locator('#country')).toHaveValue('Antarctica');

    await page.waitForTimeout(5000);
});
