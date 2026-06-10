import { test, expect } from "@playwright/test";

test("Add product to cart and verify", async ({ page }) => {

  // 1. Open website
  await page.goto('https://demowebshop.tricentis.com/');

  // 2. Click on "Books" category
  await page.locator('//a[contains(text(),"Books")]').click();

  // 3. Click "Add to cart" for first product
  await page.locator('(//input[@value="Add to cart"])[1]').click();

  // 4. Wait for success notification
  await expect(page.locator('//p[contains(text(),"The product has been added")]')).toBeVisible();

  // 5. Click on Shopping cart
  await page.locator('//span[text()="Shopping cart"]').click();

  // 6. Verify item exists in cart
  const cartItem = page.locator('//table[@class="cart"]//tr/td[3]/a');
  await expect(cartItem).toBeVisible();

  // Optional: verify quantity
  const qty = page.locator('//input[contains(@class,"qty-input")]');
  await expect(qty).toHaveValue("1");
});