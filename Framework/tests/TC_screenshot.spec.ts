import {test} from '@playwright/test'

test('Screenshot', async ({page})=>{
    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000)

    console.log("application opened");

    await page.locator("//input[@name='txtUserName']").fill("sureshit")
    await page.locator("//input[@name='txtPassword']").fill("sureshit")
    await page.waitForTimeout(3000)

    await page.locator("//input[@type='Submit']").click();
    await page.screenshot({path:'C:\\Users\\DELL\\Desktop\\Screenshot\\image.png', fullPage:true})
    console.log("screenshot captured successfully")
    await page.waitForTimeout(2000)
    //Take screenshot of specific locator

    await page.locator("//a[text()='Logout']").screenshot({path:'C:\\Users\\DELL\\Desktop\\Screenshot\\logoutButton.png'})

    //Take screenshot of specific area
    await page.screenshot({path:'C:\\Users\\DELL\\Desktop\\Screenshot\\specificArea.png', clip:{x:0,y:0,width:500,height:500}})


    
})