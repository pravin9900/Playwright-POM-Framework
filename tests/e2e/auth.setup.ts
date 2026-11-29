import path from 'path';
import { test as setup } from '@playwright/test';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';

const authFile = path.resolve(__dirname, 'auth.json');

const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;

if (!TEST_EMAIL || !TEST_PASSWORD) {
    throw new Error('Missing environment variables: TEST_EMAIL and TEST_PASSWORD are required.');
}

setup('Authenticate', async ({ page }) => {
    const loginPage = new LoginPage_SOLID(page);
    await loginPage.goto();
    await loginPage.isLoaded();
    await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
    await loginPage.verifyLoginSuccess();
    await page.context().storageState({ path: authFile });
});