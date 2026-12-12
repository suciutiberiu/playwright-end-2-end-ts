import {test, expect} from '@playwright/test'
import {join} from 'path'

test('Upload file', async ({page}) =>{
    await page.goto('Files.html')

    const fileName1 = 'src/assets/file1.txt'
    const fileName2 = 'src/assets/file2.txt'

    const fileInput = page.locator('#fileInput')

    await fileInput.setInputFiles(
        [
           fileName1, fileName2
        ]
    )

    //verify that the files was selected
    await expect(page.locator('#fileListContainer')).toContainText('file1.txt')
    await expect(page.locator('#fileListContainer')).toContainText('file2.txt')
})

test('Download file', async ({page}) => {
    await page.goto('Files.html');

    const downloadPromise = page.waitForEvent('download')
    await page.getByText('Download Document').click();
    const download = await downloadPromise;

    const path = join(__dirname, '..', '..', 'test-results', 'files', download.suggestedFilename())

    await download.saveAs(path)
})