import { test, expect } from '@playwright/test';

test('Saving storage - data is cleared - accept dialog', async ({ page }) =>{

    page.on('dialog', async dialog => {
        await dialog.accept();
    });

    const someName = 'Tiby';

    await page.goto('FeedBackForm.html');

    const NameField = page.getByRole('textbox', { name: 'Name' });

    await NameField.fill(someName);
    
    await page.getByRole('button', { 
        name: 'Save Progress'
    }).click();

    await page.reload();

    await page.getByRole('button', { 
        name: 'Clear Progress' 
    }).click();

    await page.reload();
    
    await expect(NameField).toBeEmpty();
});

test('Saving storage - data is notcleared - reject dialog', async ({ page }) =>{

    page.on('dialog', async dialog => {
        if (dialog.message().includes('clear the form')) {
            await dialog.dismiss();  
            return;      
        }
        await dialog.accept();
    });

    const someName = 'Tiby';

    await page.goto('FeedBackForm.html');

    const NameField = page.getByRole('textbox', { name: 'Name' });

    await NameField.fill(someName);
    
    await page.getByRole('button', { 
        name: 'Save Progress'
    }).click();

    await page.reload();

    // reject the dialog
    await page.getByRole('button', { 
        name: 'Clear Progress' 
    }).click();

    await page.reload();
    
    await expect(NameField).toHaveValue(someName);
});