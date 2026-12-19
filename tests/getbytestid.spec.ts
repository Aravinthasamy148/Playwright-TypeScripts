import {test} from '@playwright/test';

test('Getbytestid locator1', async({page})=>{

   await page.goto("https://senthilsmartqahub.blogspot.com/2025/05/name-address-form.html")
   
   await page.getByTestId("username").fill("Test User")
   await page.waitForTimeout(5000)

})