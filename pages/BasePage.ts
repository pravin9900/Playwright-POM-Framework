import {Page, Locator} from "@playwright/test";

export abstract class BasePage 
{
    readonly page : Page ;

    constructor(page : Page)
    {
        this.page = page ;
    }

    abstract isLoaded(): Promise<void> ;

    async click(locator: Locator) : Promise<void>
    {
        await locator.waitFor({state: 'visible'});
        await locator.click();
    }

    async fill(locator: Locator, value:string) : Promise<void>
    {
        await locator.waitFor({state:'visible'});
        await locator.fill(value);
    }

    async scrollIntoView(locator:Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }

    async navigate(url: string): Promise<void>
    {
          await this.page.goto(url, {waitUntil: 'load'});
    }

    async Select(locator: Locator, value : string): Promise<void> 
    {
        await locator.waitFor({state:'visible'});
        await locator.selectOption(value);
    }
}


