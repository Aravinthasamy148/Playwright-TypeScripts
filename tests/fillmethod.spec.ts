import {test} from '@playwright/test';

test('fillmethod', async({page})=>{

   await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/user-information.html")
   await page.getByPlaceholder("Enter Username").fill("Test User")
   
   //placeholder="Enter Address"
//   await page.getByPlaceholder("Enter Address").fill("chennai\nTamilnadu\npincode-600026")
    await page.getByPlaceholder('Enter Address').fill(`123 Example Street
Example City
pincode-00000`
);

    await page.waitForTimeout(5000)

})