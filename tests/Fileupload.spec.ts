import {test, expect} from '@playwright/test';

test('fileupload', async ({page})=>{

  await page.goto("https://qaautomationlabs.com/testing/file-upload.php")

  await page.getByTitle('Browse for a file to upload').setInputFiles('test_data/UserInfo.example.csv')
 
  await page.waitForTimeout(5000)
})
test('fileupload2', async ({page})=>{

  await page.goto("https://online2pdf.com/")
  
  const fileupload=page.waitForEvent('filechooser')

  await page.getByText("Select files").click();

  const file = await fileupload;
 
  file.setFiles(["test_data/UserInfo.example.csv"]);
  await page.waitForTimeout(5000)
})