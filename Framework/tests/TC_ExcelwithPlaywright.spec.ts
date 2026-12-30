import * as XLSX from 'xlsx'
import {test} from '@playwright/test'

test('Excel with Playwright', async({page})=>{
    const workbook =  XLSX.readFile('C:\\Users\\DELL\\Desktop\\Data.xlsx')
    
    const sheet = workbook.Sheets[workbook.SheetNames[3]]

    const data : any[] = XLSX.utils.sheet_to_json(sheet)
    const excelusername= data[0].username;
    const excelpassword =data[0].password;

    console.log(excelusername +"  "+ excelpassword)

    // apply with playwright with application

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");

    await page.locator("//input[@name='txtUserName']").fill(excelusername);
    await page.locator("//input[@name='txtPassword']").fill(excelpassword);

    await page.waitForTimeout(3000)

    await page.getByRole('button', {name :'Login'}).click();
    await page.waitForTimeout(3000)

})