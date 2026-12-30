import {test} from '@playwright/test'

test("Verify Fileupload functionality", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php")
    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(3000)

    const frame = page.frameLocator("//iframe[@id='rightMenu']")

    await frame.locator("//input[@ value='Add']").click();
    await frame.locator("//input[@name='txtEmpLastName']").fill("Patil")
    await frame.locator("//input[@name='txtEmpFirstName']").fill("Anup")

   // upload file
   await frame.locator("//input[@type='file']").setInputFiles("C:\\Users\\DELL\\Desktop\\SUresh IT.png")
   await page.waitForTimeout(3000)

   await frame.getByRole('button', {name: "Save"}).click()
   await page.waitForTimeout(2000);
   console.log("Employee added")
})