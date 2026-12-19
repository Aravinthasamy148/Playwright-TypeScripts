import {test} from '@playwright/test';

test('Getbytext locator1', async ({ page }) => {

 await page.goto("https://www.google.com/")

 const Gmail_Link = page.getByText("Gmail")
 
 await Gmail_Link.click();

 await page.waitForTimeout(5000)


 })
 test('Getbytext locator2', async ({ page }) => {

 await page.goto("https://playwright.dev/")

 const API_Element = page.getByText("API",{exact: true})
 
 await API_Element.click();

 await page.waitForTimeout(3000)


 })
 test('Getbytext locator3', async ({ page }) => {

 page.goto("https://senthilsmartqahub.blogspot.com/2025/05/text.html") 
 

//   const form_link = page.getByText("Job Application Form", {exact: true}).nth(1)

//    await form_link.click()
   await page.getByText("Job Application Form", {exact: true}).nth(1).click();

   await page.waitForTimeout(5000)


 })