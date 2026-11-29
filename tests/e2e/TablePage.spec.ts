import { test } from '../../fixtures/auth/PageFixture';

test.describe('Table Validation', () =>
{
    test('Fetch LastName and Email from employee table', async ({ tablePage }) => {
        const data = await tablePage.getRowData(2);
        await tablePage.validateRowData(data);
        const dataAllRows =  await tablePage.getAllRowData();
        for(let data of dataAllRows){
            console.log(`LastName : ${data.lastName} and Email: ${data.email}, Salary - ${data.salary}` );
        }
    });

     test('Fetch LastName for Max salary from employee table', async ({ tablePage }) => {
        const dataAllRows =  await tablePage.getAllRowData();
        let ln :string ='';
        let maxSal: number = 0;
        
        for(let data of dataAllRows){
            const sal1 = Number(data.salary.replace(/[$,]/g, ''));
            if (!Number.isFinite(sal1)) {
                throw new Error(`Invalid salary value: ${data.salary}`);
            }
            if(sal1 > maxSal){
                maxSal= sal1;
                ln = data.lastName;
            } 
        }
         console.log(`LastName : ${ln} and Salary : ${maxSal}` );
    });
});