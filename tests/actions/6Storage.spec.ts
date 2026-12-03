import { test, expect } from '@playwright/test';

test('Saving storage - correct load', async ({ page }) => {
    await page.goto('FeedbackForm.html');

    const someName = 'Tiby';

    const nameField = page.getByRole('textbox', { name: 'Name' });
    await nameField.fill(someName);
    await page.getByRole('button', 
        { name: 'Save Progress'
        }).click();

    await page.reload();

    await expect(nameField).toHaveValue(someName);
})