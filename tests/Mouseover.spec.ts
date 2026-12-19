import {test} from '@playwright/test';

test('mosueover example1', async({page})=>{

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/product-filter.html")
    
    await page.getByText("Category").hover()
    await page.waitForTimeout(5000)
    await page.getByText("Electronics",{exact:true}).click()
    await page.waitForTimeout(5000)
       

}) 
