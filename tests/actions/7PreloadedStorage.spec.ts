import { test, expect } from '@playwright/test';

test.use({ 
    storageState: {
        cookies: [],
        origins: [{
            origin: 'http://localhost:5000',
            localStorage: [{
                name: 'name',
                value: 'Tiby'
            }]
        }]
    } 
})

test ('Storage - load from configuration', async ({ page }) => {
    await page.goto('FeedbackForm.html');

    const nameField = page.getByRole('textbox', { name: 'name' });
    await expect(nameField).toHaveValue('Tiby');
})

test ('Storage - `configure inside the test`', async ({ page }) => {
    await page.goto('FeedbackForm.html');

    await page.evaluate(() => {
        localStorage.setItem('email', 'tiby@example.com');
    })

    await page.reload();

    const emailField = page.getByRole('textbox', { name: 'email' });
    await expect(emailField).toHaveValue('tiby@example.com');
})