import {test} from '@playwright/test';

test('fillmethod', async({page})=>{

   await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/user-information.html")
   
//    await page.locator("#city").clear()
//    await page.locator("#city").fill("Chennai")

      const city_textbox = page.locator("#city")
      await city_textbox.clear()
      await city_textbox.fill("Chennai")

   await page.waitForTimeout(5000)

})