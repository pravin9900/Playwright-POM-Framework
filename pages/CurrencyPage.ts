import {Locator, Page, expect} from '@playwright/test';
import { BasePage } from './BasePage';

export class CurrencyPage extends BasePage {
    readonly currencyDropdown : Locator;

    constructor(page:Page){
        super(page);
        this.currencyDropdown = page.getByRole('combobox',{name:'Select Currency'});
    }

    async goto(): Promise<void>  
    {
        await this.navigate('/');
    }

    async isLoaded(): Promise<void> {
        await this.currencyDropdown.waitFor({state:'visible'});
    }

    async selectCurrency(currency : 'INR'| 'USD') : Promise<void>
    {
        await this.currencyDropdown.waitFor({state:'visible'});
        await Promise.all(
            [
                this.currencyDropdown.waitFor({state:'visible'}),
                this.currencyDropdown.selectOption({label : currency})
            ]
        )
    }

    async verifyDropdownValue(value:string):Promise<void>  
    {
        await this.currencyDropdown.waitFor({state:'visible'});
        await expect(this.currencyDropdown).toHaveValue(value);
    }

}