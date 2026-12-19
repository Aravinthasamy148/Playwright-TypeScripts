//Multiple tab - pages displayed as tabs within the same browser window
//multiplr window - separate browser windows opened independently

// tab 
// page.waitForEvent('popup')

// window
// context.waitforEvent('page')

import {test,expect} from '@playwright/test';

test.describe('multiple tabs and windows', ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto("https://demoqa.com/browser-windows");
    });

    test('Multiple tabs', async({page})=>{
    
    const popupPromise = page.waitForEvent('popup')
    await page.getByRole('button',  {name : 'New Tab'}).click()
    const newtab = await popupPromise;
    await newtab.waitForLoadState();
    await expect(newtab).toHaveURL(/sample/)
    })

test('Multiple window', async({page, context})=>{
    const newPagePromise = context.waitForEvent('page')
    await page.locator("#windowButton").click()
    const newPage = await newPagePromise;
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/sample/)

   })

})