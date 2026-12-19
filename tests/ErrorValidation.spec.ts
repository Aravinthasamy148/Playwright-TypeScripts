import {test,expect} from '@playwright/test';

test("Validating Error message", async({page})=>{

    await page.goto("https://senthilsmartqahub.blogspot.com/2025/05/bus-booking-portal.html")

    await page.getByText("Search Buses").first().click()

    const errorMsg = await page.locator("#ErrorMsg").textContent();

    console.log(errorMsg)

    expect(errorMsg).toBe("Please fill all required fields.")

    await page.waitForTimeout(5000)

})