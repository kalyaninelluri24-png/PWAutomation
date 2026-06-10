import {test,expect,locator} from '@playwright/test';
test("verify single selector dropdown count",async ({page}) => {
    await page.goto('https://practice.expandtesting.com/dropdown');
    const dropdown:locator=await page.locator('#dropdown>option');
    await expect(dropdown).toHaveCount(3);
    await page.waitForTimeout(5000);
    
})
test("verify selecting option1",async ({page})=>{
    await page.goto('https://practice.expandtesting.com/dropdown');
    await page.locator('#dropdown').selectOption('1');
    await expect(page.locator('#dropdown')).toHaveValue('1');
    await page.waitForTimeout(5000);
    

})

test("print all options", async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dropdown');

    const options = page.locator('#dropdown option');
    const count = await options.count();

    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).textContent();
        console.log(text);
    }
});

test("verify the presence of option 1",async ({page})=>{
await page.goto('https://practice.expandtesting.com/dropdown');
const dropdownText = await page.locator('#dropdown option').allTextContents();
expect(dropdownText).toContain('Option 1');
})

test("verify triming option of the dropdown",async ({page}) => {
    await page.goto('https://practice.expandtesting.com/dropdown');
    
const optionsText = (await page.locator('#country>option').allTextContents())
        .map(text => text.trim());
    console.log(optionsText);
    expect(optionsText).toContain('Argentina');

    
})