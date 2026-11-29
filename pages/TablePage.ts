import {Page, Locator, expect} from '@playwright/test';
import { BasePage } from './BasePage';

export interface TableRowData{
    lastName:string;
    email:string;
    salary:string;
}

export class TablePage extends BasePage
{
    readonly table : Locator;

    constructor(page:Page){
        super(page);
        this.table = page.locator('#employees-table').first();
    }

    async goto(): Promise<void> {
        await this.navigate('https://assertqa.com/practice/webtables');
    }

    async isLoaded(): Promise<void> {
        await expect(this.table).toBeVisible({timeout:10000});
    }

    private getRows(): Locator {
      return this.table.locator('tbody tr');
    }

    async getRowCount(): Promise<number> {
       return await this.getRows().count();
    }

    async getRowData(rowIndex: number) : Promise<TableRowData>{
        const row = this.getRows().nth(rowIndex);
        const cell = row.locator('td');
        const lastName = await cell.nth(2).textContent();
        const email = await cell.nth(3).textContent();
        const salary = await cell.nth(5).textContent();

        return {
            lastName : lastName?.trim() || '',
            email: email?.trim() || '',
            salary: salary?.trim() || ''
        };
    }


    async getAllRowData(): Promise<TableRowData []> {
        const rowsCount = await this.getRowCount();
        const rowsData : TableRowData [] =[];

        for(let i=0; i< rowsCount ;i++){
            const data = await this.getRowData(i);
            rowsData.push(data);
            // console.log(data);
        }
        return rowsData ;
    }

    async validateRowData(rowData: TableRowData): Promise<void> {
        expect(rowData.lastName).toBeTruthy();
        expect(rowData.email).toBeTruthy();
        console.log('lastName', rowData.lastName);
        console.log('email', rowData.email);
    }

}
