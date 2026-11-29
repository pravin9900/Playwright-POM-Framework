import { test } from '../../fixtures/auth/PageFixture';
import loginData from '../../test-data/KaprukaLogin.json';
import { ScreenshotUtils } from '../../utils/ScreenshotUtils';

const TEST_EMAIL = process.env.TEST_EMAIL;
const TEST_PASSWORD = process.env.TEST_PASSWORD;

if (!TEST_EMAIL || !TEST_PASSWORD) {
    throw new Error('Missing environment variables: TEST_EMAIL and TEST_PASSWORD are required.');
}

test.describe('Kapruka Login test', () => {
    test('Validate user should be login successfully', async ({ loginPage }) => {
        await ScreenshotUtils.takeScreenshot(loginPage.page , 'Before_Login');
        await loginPage.login(TEST_EMAIL, TEST_PASSWORD);
        await loginPage.verifyLoginSuccess();
        await ScreenshotUtils.takeScreenshot(loginPage.page, 'After_Login');
    });

    // for (const [index, user] of loginData.entries()) {
    //     test(`Validate login with test data ${index + 1}`, async ({ loginPage }) => {
    //         await loginPage.login(user.username, user.password);
    //         await loginPage.verifyLoginSuccess();
    //     });
    // }
});