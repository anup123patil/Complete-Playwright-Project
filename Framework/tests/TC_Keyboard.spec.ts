import {test} from '@playwright/test'

test('Keyboard action', async({page})=>{
    await page.goto("https://ctcorphyd.com/SureshIT/login.php");

    await page.locator("//input[@name='txtUserName']").click()
    await page.keyboard.type("sureshit")
    await page.waitForTimeout(3000)
    await page.keyboard.press("Tab")
    await page.waitForTimeout(3000)
    await page.keyboard.type("sureshit")
    await page.waitForTimeout(3000)
    await page.keyboard.press("Enter")
    await page.waitForTimeout(3000)


    for (let i=0; i<2; i++){
        await page.keyboard.press("Tab")
    }
    
    await page.keyboard.press("Enter")

    console.log("Logged out")
})