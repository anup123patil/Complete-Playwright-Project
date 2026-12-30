import {test} from '@playwright/test';

test('TC_LoginLogout', async({page})=>{
    await page.goto("https://ctcorphyd.com/SureshIT/login.php")
    console.log("application opened")
    await page.waitForTimeout(3000)

    await page.locator("//input[@name='txtUserName']").fill("sureshit")
     await page.waitForTimeout(3000)

     await page.locator("//input[@type='password']").fill("sureshit")
     await page.waitForTimeout(2000)

     await page.locator("//input[@value='Login']").click()
     console.log("Login completed")
     await page.waitForTimeout(3000)

     await page.getByText("Logout").click()
     await page.waitForTimeout(3000)
     console.log("Logout completed")
})