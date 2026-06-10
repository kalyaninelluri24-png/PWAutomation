import { test, expect,Locator} from '@playwright/test';
    
    test('Radio Button Actions',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

   const femaleRadio:locator=page.locator('#female');
   

    await expect(femaleRadio).toBeVisible
    await expect(femaleRadio).toBeEnabled
    await expect(femaleRadio).isChecked
    await page.waitForTimeout(6000);

});

 test('Radio Button male',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

   const maleRadio:locator=page.locator('#male');
   

    await expect(maleRadio).toBeVisible
    await expect(maleRadio).toBeEnabled
    await expect(maleRadio).isChecked
    await page.waitForTimeout(6000);

});


