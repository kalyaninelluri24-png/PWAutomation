import { test,expect } from "@playwright/test";



/*test("verify shopping cart",async({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await expect(page.locator('a.ico-cart')).toBeVisible();
    await page.click('a.ico-cart');
    await page.screenshot({ path: 'fullpage.png', fullPage: true });
    await page.waitForTimeout(10000);
})
*/
/*test("verify search box",async({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    
    await page.locator("//input[@id='small-searchterms']").fill('computers');
    await page.locator("//button[@class='button-1 search-box-button']").click();
    await expect(page).toHaveURL(/search/);
    await page.waitForTimeout(5000);

})*/
test("verify search box functionality",async({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await page.locator("//input[@id='small-searchterms']").fill('computers');
    await page.locator("//input[@value='Search']").click();
    await expect(page).toHaveURL('https://demo.nopcommerce.com/search?q=computers');
    
await expect(page.locator("//div[@class='no-result']"))
    .toHaveText('No products were found that matched your criteria.');
    await page.screenshot({ path: 'fullpage.png', fullPage: true });

    
})