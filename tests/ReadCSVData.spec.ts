import {test} from '@playwright/test';
import {parse} from 'csv-parse/sync';
import fs from "fs"

const csvdata = parse<Record<string,string>>(fs.readFileSync("test_data/UserInfo.example.csv"),
{
columns:true,
skip_empty_lines:true,
skip_records_with_empty_values:true

})

test("reading data from CSV",async({page})=>{

for(const data of csvdata)
    {
console.log(data.Name)
console.log(data.Age)
console.log(data.Country)

await page.goto("https://senthilsmartqahub.blogspot.com/2025/05/user-info-form.html")

await page.getByPlaceholder("Enter your name").fill(data.Name)
await page.getByPlaceholder("Enter your age").fill(data.Age)
await page.locator("#country").selectOption({label:data.Country})
await page.locator('#submitBtn').click()
await page.waitForTimeout(6000)
}
})