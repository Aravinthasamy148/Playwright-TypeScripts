import { test } from '@playwright/test';
import dotenv from "dotenv"


//loadthe .env file
dotenv.config({path:'test_data/.env.dev'})

test("Reading data from DotENV", async({page})=>{

    //process.env
    const applicationURL = process.env.url as string

    console.log(applicationURL)

    await page.goto(applicationURL)

})
