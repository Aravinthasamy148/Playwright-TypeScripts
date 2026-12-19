import {test} from '@playwright/test';

test('Demo test', async ({ page }) => {

 await page.goto("https://www.google.com/")
  const titleofapplication = page.title();

  console.log(titleofapplication)

})