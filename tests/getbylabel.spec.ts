import {test} from '@playwright/test';

test('Getbylabel locator1', async ({ page }) => {

 await page.goto("https://www.google.com/")

 //aria-label="Search"
 await page.getByLabel("Search",{exact: true}).fill("Playwright")

 })

 test("getbylabel locator 2", async ({ page })=> {
    
   await page.goto("https://vercel.com/templates/ecommerce")

   await page.getByLabel("Search",{exact: true}).fill("CMS")

   await page.waitForTimeout(5000)
})

 test("getbylabel locator 3", async ({ page })=> {
    
   await page.goto("https://en.wikipedia.org/")

   await page.getByLabel("Search Wikipedia",{exact: true}).fill("Playwright")

   await page.waitForTimeout(5000)
})