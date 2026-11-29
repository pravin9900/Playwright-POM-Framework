import { test as base, expect } from '@playwright/test';
import { createConnection, type Connection } from 'mysql2/promise';
import { LoginPage } from '../../pages/LoginPage';
import { TablePage } from '../../pages/TablePage';
import { LoginPage_SOLID } from '../../pages/LoginPage_SOLID';
import { CurrencyPage } from '../../pages/CurrencyPage';

type PageFixtures = {
    loginPage: LoginPage;
    tablePage: TablePage;
    dbConnection: Connection;
    loginPageSolid : LoginPage_SOLID ;
    currencyPage : CurrencyPage ;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.isLoaded();
        await use(loginPage);
    },
    loginPageSolid : async ({ page }, use) => {
        const loginPageSolid = new LoginPage_SOLID(page);
        await loginPageSolid.goto();
        await loginPageSolid.isLoaded();
        await use(loginPageSolid);
    },
    tablePage: async ({ page }, use) => {
        const tablePage = new TablePage(page);
        await tablePage.goto();
        await tablePage.isLoaded();
        await use(tablePage);
    },

    currencyPage : async({page},use) =>{
        const currencyPage =  new CurrencyPage(page);
        await currencyPage.goto();
        await currencyPage.isLoaded();
        await use(currencyPage);
    },

    
    dbConnection: async ({}, use) => {
        const host = process.env.MYSQL_HOST;
        const user = process.env.MYSQL_USER;
        const password = process.env.MYSQL_PASSWORD;
        const database = process.env.MYSQL_DATABASE;
        const portValue = process.env.MYSQL_PORT ?? '3306';
        const port = Number(portValue);

        if (!host || !user || !password || !database) {
            throw new Error(
                'MySQL fixture requires MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE.',
            );
        }

        if (!Number.isInteger(port) || port < 1 || port > 65535) {
            throw new Error('MYSQL_PORT must be an integer between 1 and 65535.');
        }

        const connection = await createConnection({
            host,
            port,
            user,
            password,
            database,
        });

        try {
            await use(connection);
        } finally {
            await connection.end();
        }
    },
});

export { expect } from '@playwright/test';
