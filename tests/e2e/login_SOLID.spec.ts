import {test, expect} from '@playwright/test';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';
import { ScreenshotUtils } from '../../utils/ScreenshotUtils';

const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;


if(!TEST_EMAIL || !TEST_PASSWORD)
    {
        throw new Error('Missing env variables');
    }

test.use({storageState: {cookies: [], origins: []}});
//function in playwright - grouping of the test cases
test.describe('Kapruka Login Test', () =>
{
    // test.describe('Unauthenticated login', () => {
        test.use({storageState: {cookies: [], origins: []}});

        test('Valid user should login successfully', async({page}) =>
        {
            const loginPage = new LoginPage_SOLID(page);
            await loginPage.goto();
            await loginPage.isLoaded();
            await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
            await loginPage.verifyLoginSuccess();
        });
    // });

})

//SESSION STORAGE
