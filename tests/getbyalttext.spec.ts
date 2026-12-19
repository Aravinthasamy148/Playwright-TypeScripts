import {test, expect} from '@playwright/test';

test('Getbyalttext locator1', async ({ page }) => {

await page.goto("https://www.saucedemo.com/")

 await page.getByPlaceholder("Username").fill("standard_user")
 await page.getByPlaceholder("Password").fill("secret_sauce")


await page.getByRole('button', { name: 'Login' }).click();
   
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


await page.getByAltText("Sauce Labs Backpack", {exact: true}).click();

await page.waitForTimeout(6000)

})