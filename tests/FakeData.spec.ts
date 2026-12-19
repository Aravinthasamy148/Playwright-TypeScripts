import {test} from '@playwright/test';
import {fakerEN_IN} from "@faker-js/faker";

test("Generating-faker-js data", async ({page})=>{

    // console.log(fakerEN_IN.person.firstName())
    // console.log(fakerEN_IN.phone.number())
    // console.log(fakerEN_IN.location.state())

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/03/jobapplicationform.html")
    
    await page.getByPlaceholder("Enter your full name").fill(fakerEN_IN.person.fullName())

    await page.getByPlaceholder("Enter your email").fill(fakerEN_IN.internet.email())

    await page.getByPlaceholder("Enter your phone number").fill(fakerEN_IN.phone.number())

    await page.waitForTimeout(6000)
})
