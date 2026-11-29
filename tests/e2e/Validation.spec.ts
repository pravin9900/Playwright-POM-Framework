import {test, expect} from '@playwright/test';
import { ScreenshotUtils } from '../../utils/ScreenshotUtils';
 
//function in playwright - grouping of the test cases
test.describe('Kapruka Login Test', () =>
{ 
    
    test('Valid user should login successfully_accountProfileSecurity', async({page}) =>
    {
        await page.goto('https://www.kapruka.com/shops/customerAccounts/accountProfileSecurity.jsp');
        await expect(page).toHaveTitle('Profile & Security - Kapruka');
        await expect(page).toHaveURL(/accountProfileSecurity\.jsp/);
        await ScreenshotUtils.takeScreenshot(page, "accountProfileSecurity");
    }
    )

    test('Valid user should login successfully_address_manager', async({page}) =>
    {
        await page.goto('https://www.kapruka.com/shops/customerAccounts/address_manager.jsp');
        await expect(page).toHaveTitle('Kapruka Address Manager');
        await ScreenshotUtils.takeScreenshot(page, "address_manager");
    }
    )
})

//SESSION STORAGE
