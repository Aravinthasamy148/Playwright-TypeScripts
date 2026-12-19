import {test} from '@playwright/test';
test('Getbyplaceholder locator1', async ({ page }) => {

 await page.goto("https://senthilsmartqahub.blogspot.com/2025/05/user-info-form.html")

 await page.getByPlaceholder("Enter your name").fill("william")
 
 await page.getByPlaceholder("Enter your age").fill("30")

 await page.waitForTimeout(5000)


 })

test('Getbyplaceholder locator2', async ({ page }) => {

    await page.goto("https://www.yahoo.com/kb/account")

    await page.getByPlaceholder("Search the web",{exact:true}).fill("playwright")
    

})