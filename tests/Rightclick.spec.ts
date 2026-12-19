import {test} from '@playwright/test';

test('Rightclick', async({page})=>{

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/03/software-installation-dashboard.html")

    await page.getByText("VS Code").click({button:'right'})

    await page.waitForTimeout(5000)

    await page.getByText("mark Failed").click()

    await page.waitForTimeout(5000)

})