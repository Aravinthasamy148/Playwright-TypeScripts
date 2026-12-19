
import { test, expect } from '@playwright/test';

test('Alerts', async ({ page }) => {

    await page.goto('https://senthilsmartqahub.blogspot.com/2026/09/studenttable.html');

    // Handle JavaScript confirmation dialog
    page.once('dialog', async (dialog) => {
        console.log('Dialog message:', dialog.message());
        console.log('Dialog type:', dialog.type());

        await dialog.accept();
    });

    // Locate Bob's row
    const bobRow = page.getByRole('row', {
        name: '102 Bob Smith 17 11 Delete'
    });

    // Click Delete
    await bobRow.getByRole('button', { name: 'Delete' }).click();

    // Verify Bob's record is removed
    await expect(bobRow).toHaveCount(0);

});
