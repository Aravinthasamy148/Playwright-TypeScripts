import {test,expect} from '@playwright/test';

test('checkanduncheck', async({page})=>{

   await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/user-information.html")

   // await page.locator('input[value="Female"]').check();

   // await page.locator("#agreeCheck").check();

   // await page.locator('#agreeCheck').check();
   // await page.locator('#agreeCheck').uncheck();
   
   const checkbox =page.locator('#agreeCheck')
   await page.locator('#agreeCheck').check();
   await expect(checkbox).toBeChecked();
   await page.locator('#agreeCheck').uncheck();
      await expect(checkbox).not.toBeChecked();

   await page.waitForTimeout(5000)


})