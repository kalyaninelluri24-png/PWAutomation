import { test, expect } from '@playwright/test';

/*test("verify the locators", async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/login');

    
    await expect(page.locator("#small-searchterms")).toBeVisible();
    await page.locator("#small-searchterms").fill("books");

    
    await page.waitForTimeout(10000);
});

test("verify register",async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page.locator('a.ico-register')).toBeVisible();
    await page.click('a.ico-register');
    await page.waitForTimeout(10000);
})

test("verify login",async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page.locator('a.ico-login')).toBeVisible();
    await page.click('a.ico-login');
    await page.waitForTimeout(5000);
})

test("verify shopping cart",async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page.locator('a.ico-cart')).toBeVisible();
    await page.click('a.ico-cart');
    await page.waitForTimeout(5000);

})*/


/*test("verify Email", async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');
  await expect(page.locator('#small-searchterms')).toBeVisible();
  await expect(page.locator('input[value="Search store"]')).toHaveValue("Search store")
 

  await page.waitForTimeout(5000);
});*/


test('Search laptops and validate results in Demo Web Shop', async ({ page }) => {

  // 1. Open application
  await page.goto('https://demowebshop.tricentis.com/login');

  // 2. Click on search box (top search field)
  const searchBox = page.locator('#small-searchterms');
  await expect(searchBox).toBeVisible();
  await searchBox.click();

  // 3. Fill the text box with "laptops"
  await searchBox.fill('laptops');

  // Press Enter or click search button
  await page.locator('input[value="Search"]').click();

  // 4. Redirect to next page (validate search results page)
  await expect(page).toHaveURL(/search/);

  // 5. Validate if images of laptops are visible
  const productImages = page.locator('.product-item img');

  await expect(productImages.first()).toBeVisible();

  // Optional: ensure at least one product is present
  const count = await productImages.count();
  console.log(`Number of products found: ${count}`);

  // 6. Validate user is able to click on a laptop
  const firstProduct = page.locator('.product-item').first();

  await expect(firstProduct).toBeVisible();
  await firstProduct.click();

  // Validate navigation to product details page
  await expect(page).toHaveURL(/\/\w+/);

});