import {test} from '@playwright/test';

test('multipleElement example1', async({page})=>{

 await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/online-store.html")

 const checkboxes = await page.locator("//input[@type='checkbox']").all()

 for(const checkbox of checkboxes)
 {
    await checkbox.check();
 }
    await page.waitForTimeout(5000)
})

test('multipleElement example2', async({page})=>{

 await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/restaurant-menu.html")

//  const menu_items = await page.locator("//table//tr//td[1]").all()

//  console.log(menu_items.length)

//  for(const names of menu_items)
//  {
//     console.log(await names.textContent())
//  }

const menu_items = await page.locator("//table//tr//td[1]").allTextContents()

console.log(menu_items)


 await page.waitForTimeout(5000)
})