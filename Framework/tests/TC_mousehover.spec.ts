import {test, expect} from '@playwright/test'
test("Verify mousehover functionality" , async({page})=>{
    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.locator("//input[@name='txtUserName']").fill("sureshit")
    await page.locator("//input[@name='txtPassword']").fill("sureshit")
    await page.waitForTimeout(3000);
    await page.locator("//input[@type='Submit']").click()
    await page.waitForTimeout(3000);

    await page.locator("//span[text()='PIM']").hover();
    console.log("Mousehover on PIM is done")
    await page.waitForTimeout(3000)

    await page.getByText("Add Employee").click();
    console.log("clicked on add employee button")
    await page.waitForTimeout(3000)

    await page.getByText("Logout").click();

})