import {test} from '@playwright/test'

test("Verify Alert", async({page})=>{
    //--Test step
    // Handling ALert pop ups

    page.on("dialog",async(dialog)=>{

        console.log("Alert Message :"+dialog.message())
        await page.waitForTimeout(3000)
        await dialog.accept()
        
    });

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    console.log("Application Launched")
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@type='Submit']").click();
     console.log("Application opened")
     await page.waitForTimeout(3000);

     await page.locator("//input[@name='txtPassword']").fill("sureshit");

    await page.waitForTimeout(3000);

    await page.locator("//input[@type='Submit']").click();

     await page.waitForTimeout(3000);

     await page.locator("//a[text()='Logout']").click()
     await page.waitForTimeout(3000);
     console.log("Logout Completed")

} )