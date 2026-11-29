import {test, expect} from '@playwright/test';
import loginTestData from '../../test-data/LoginTestData.json';

for(let user of loginTestData){
    test(`Verify Sauce login with ${user.username}`, async({page})=>
    {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(user.username);
        await page.locator('#password').fill(user.password);
        await page.locator('#login-button').click();
    }
)
}

// test('Login with first user', async ({page}) =>
// {

//     await page.goto('https://www.saucedemo.com/');

//     await page.locator('#user-name').fill(loginData[0].username);

//     await page.locator('#password').fill(loginData[0].password);

//     await page.locator('#login-button').click();

// });

//Dynamic Testing (Dynamic Looping)

// for (const user of loginData) {
//     test(`Login with ${user.username}`, async ({ page }) => {
//         await page.goto('https://www.saucedemo.com/');
//         await page.locator('#user-name').fill(user.username);
//         await page.locator('#password').fill(user.password);
//         await page.locator('#login-button').click();
//     });
// }