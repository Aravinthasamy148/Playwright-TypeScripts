import {test} from '@playwright/test';

test('Getbytittle locator1', async ({page})=>{

    await page.goto("https://senthilsmartqahub.blogspot.com/2025/06/e-commerce.html")

    await page.getByTitle("OnePlus 12").click();

    await page.waitForTimeout(5000)
    




})