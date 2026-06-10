import { test, expect, Locator } from '@playwright/test';

test("validate check box",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const Mondaycheckbox:Locator=page.getByLabel('monday');
    await Mondaycheckbox.check();
    await expect(Mondaycheckbox).toBeChecked();
await page.waitForTimeout(5000);
await page.screenshot({ path: 'fullpage.png', fullPage: true });
})

test("validate check box for Tuesday",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const Tuesdaycheckbox:Locator=page.getByLabel('Tuesday')
    await Tuesdaycheckbox.check();
    await expect(Tuesdaycheckbox).toBeChecked();
    await page.waitForTimeout(5000);
    await page.screenshot({ path: 'fullpage.png', fullPage: true });
})