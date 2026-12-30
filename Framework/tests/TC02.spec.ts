import {test} from '@playwright/test';


test('TC002',async({page})=>{
    await page.goto("https://ctcorphyd.com/SureshIT/login.php")
    console.log("application opened")
    await page.waitForTimeout(3000)
})