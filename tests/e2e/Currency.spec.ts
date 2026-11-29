import {test, expect} from '../../fixtures/auth/PageFixture';
import { CurrencyPage } from '../../pages/CurrencyPage';

test.describe('Verify currency',() =>{

    test('Verify Currency conversion from INR to USD', async({currencyPage})=>{
        await currencyPage.selectCurrency('INR');
        await currencyPage.verifyDropdownValue('INR');

        await currencyPage.selectCurrency('USD');
        await currencyPage.verifyDropdownValue('USD');
    })

     test('Verify Currency conversion from USD to INR', async({currencyPage})=>{
        await currencyPage.selectCurrency('USD');
        await currencyPage.verifyDropdownValue('USD');

        await currencyPage.selectCurrency('INR');
        await currencyPage.verifyDropdownValue('INR');
    })
    
})
