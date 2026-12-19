import {test} from '@playwright/test';

test('Screenshot', async ({page})=>{

    await page.goto("https://qaautomationlabs.com/testing/file-upload.php")

    // await page.waitForLoadState('networkidle')

    // await page.screenshot({path:'screenshot.png', fullPage:true})

    //particular element screenshot
    await page.getByTitle('Browse for a file to upload',{exact:true}).screenshot({path:'screenshot1.png'})

})