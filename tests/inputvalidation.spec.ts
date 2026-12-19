import {test, expect} from '@playwright/test';

test('Inputvalidation', async({page})=>{


  await page.goto("https://senthilsmartqahub.blogspot.com/2025/11/quantity-update.html#comments")

   const productname = await page.locator("#ProductName").inputValue()

   console.log(productname)

   await expect(productname).toBe("Bluetooth Speaker")


})

test('Getattribute', async({page})=>{


  await page.goto("https://senthilsmartqahub.blogspot.com/2025/11/quantity-update.html#comments")

   const getattribute = await page.locator("#ProductName").getAttribute("value")

   console.log(getattribute)

   await expect(getattribute).toBe("Bluetooth Speaker")


})