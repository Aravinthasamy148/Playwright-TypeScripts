
import { test, expect } from '@playwright/test';

test('Verify PIM page', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    await expect(page.getByRole('heading', {
        name: 'PIM'
    })).toBeVisible();

});
