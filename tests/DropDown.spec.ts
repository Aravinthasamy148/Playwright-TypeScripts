import {test, expect} from '@playwright/test';

test('dropdown example1', async({page})=>{
    
    await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/online-store.html")
    
    // await page.locator('#payment').selectOption({index:2})
    await page.locator('#payment').selectOption({value:"CC"})
    
    // await page.locator('#payment').selectOption({label:'Net Banking'})

    // await page.locator('#payment').selectOption('Net Banking')
    await page.waitForTimeout(5000)


})
test('handling mult-selection dropdown', async({page})=>{
    
    await page.goto("https://senthilsmartqahub.blogspot.com/2026/03/jobapplicationform.html")
    

    await page.locator('#location').selectOption([{index:0},{label:"Chicago"}])
     
    await page.locator('#location').selectOption([])
    
    await page.waitForTimeout(5000)


})