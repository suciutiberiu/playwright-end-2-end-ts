import {test, expect} from '@playwright/test'

test('Fill actions', async ({ page }) => {
    await page.goto('FeedBackForm.html');

    const nameField = page.getByRole('textbox', {name: 'Name'})
    // const nameField = page.locator('input[name="name"]');

    await nameField.fill('Tiby');

    await nameField.fill('John');

    // type actions is deprecated
    await nameField.type(' Doe');

    await nameField.press('T');
});

test('Key actions', async ({ page }) => {
    await page.goto('FeedBackForm.html');

    const nameField = page.getByRole('textbox', {name: 'Name'})

    await nameField.fill('Tiby');

    await expect(nameField).toHaveValue('Tiby');

    await page.keyboard.press('Control+A');
    await page.keyboard.down('Backspace');

    await expect(nameField).toBeEmpty();

});