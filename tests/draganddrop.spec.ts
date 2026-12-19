import {test} from '@playwright/test';

test('draganddrop example1', async({page})=>{


    await page.goto("https://senthilsmartqahub.blogspot.com/2026/03/food-order-status-board.html")

    const sourceElement= await page.getByText("Burger")

    const targetElement= await page.getByText("READY")

    await sourceElement.dragTo(targetElement)

    await page.waitForTimeout(5000)
    
})