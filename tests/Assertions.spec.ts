import { test, expect } from '@playwright/test';

test('Assertions', async ({ page }) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/01/mobile-recharge.html");

    //auto-retrying assertions
     await expect.soft(page).toHaveTitle("Mobile Recharge");
     console.log("Script ends....")

    // non-retrying assertions
    // let titlevalue = await page.title()
    // expect(titlevalue).toBe("Mobile Recharge")

});