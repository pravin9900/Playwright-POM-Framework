import {expect, test} from '@playwright/test';
import path from 'path';

test('File Upload', async ({ page }) => {
     await page.goto('https://the-internet.herokuapp.com/upload');
     const chooseFile = await page.getByRole('button', {name : 'Choose File'});
     await chooseFile.setInputFiles('test-data/Sample.pdf');
     await page.locator('#file-submit').click();

     await expect(page.locator('#uploaded-files')).toHaveText('Sample.pdf');

});


test('Multiple File Upload', async ({ page }) => {
     await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');
     const fileInput = page.locator('input[type="file"]');
     await fileInput.setInputFiles([
        path.resolve(__dirname, '../../test-data/Sample.pdf'),
        path.resolve(__dirname, '../../test-data/KaprukaLogin.json')
     ]);
     await expect(page.locator('#fileList')).toContainText('Sample.pdf');
     await expect(page.locator('#fileList')).toContainText('KaprukaLogin.json');

});