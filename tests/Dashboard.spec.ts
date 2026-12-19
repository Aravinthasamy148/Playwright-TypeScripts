
import { test, expect } from '@playwright/test';

test('Verify Dashboard', async ({ page }) => {

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',
        {
            waitUntil: 'commit',
            timeout: 60000
        }
    );

    // await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index", {
    //     timeout: 30000
    // });

    

    // await expect(
    //     page.getByRole('heading', { name: 'Dashboard' })
    // ).toBeVisible();

});
