import { test, expect } from '@playwright/test';

test('Check actions', async ({ page }) => {

    await page.goto('FeedBackForm.html');

    const checkBox = page.getByRole('checkbox', {
        name: 'I agree to the site' });

    await checkBox.check();
    await expect(checkBox).toBeChecked();
    await checkBox.uncheck();
    await expect(checkBox).not.toBeChecked();
});

test ('Select actions', async ({ page }) => {
    await page.goto('FeedBackForm.html');

    const improvementInput = page.getByLabel('Areas for Improvement');

    await improvementInput.selectOption('content');
    await expect(improvementInput).toHaveValue('content');

    await improvementInput.selectOption(['content', 'presentation', 'timing']);
    await expect(improvementInput).toHaveValues(['content', 'presentation', 'timing']);
    await expect (improvementInput).not.toHaveValue('others');
})