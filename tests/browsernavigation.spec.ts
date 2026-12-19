import {test} from'@playwright/test';

test('Browsernavigation', async ({page})=>{

   await page.goto("https://www.google.com/")
   await page.getByText("Gmail").click()

    await page.goBack()

    await page.goForward()
    await page.reload()

})