import {test} from '@playwright/test';

test ('scrolldown', async({page})=>{

  await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/online-store.html#comments")

  const submitorderbutton = page.getByText("Submit Order")

  submitorderbutton.scrollIntoViewIfNeeded()

  await page.waitForTimeout(5000)

})