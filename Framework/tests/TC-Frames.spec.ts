import {test} from '@playwright/test'
 test("TC_Frames", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/index.php");

    console.log("Launced application")
    await page.waitForTimeout(3000)

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.locator("//input[@name='txtPassword']").fill("sureshit")
    await page.locator("//input[@type='Submit']").click()

    await page.waitForTimeout(3000)
    console.log("opened application")

    const frame =  page.frameLocator("//iframe[@id='rightMenu']")
    await frame.locator("//input[@type='button'][@value='Add']").click()

    await page.waitForTimeout(3000)
    console.log("Clicked on add button")
    await frame.locator("//input[@id='txtEmpFirstName']").fill("Anup")
    await frame.locator("//input[@id='txtEmpLastName']").fill("Patil")

     await page.waitForTimeout(3000)
     await frame.getByTitle('Save').click();
     await page.waitForTimeout(3000)

     await page.getByText('Logout')

})