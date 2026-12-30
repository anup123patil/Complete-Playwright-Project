import {test} from '@playwright/test'

test("Verify dropdown functionality", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000)

    await page.locator("//input[@name='txtUserName']").fill("sureshit")
    await page.locator("//input[@name='txtPassword']").fill("sureshit")
    await page.waitForTimeout(3000)

    await page.getByRole('button', {name:'Login'}).click();
    await page.waitForTimeout(3000)

    const frame = page.frameLocator("//iframe[@id='rightMenu']")
    await frame.locator("//select[@id='loc_code']").selectOption("Emp. ID");

    await frame.locator("//select[@id='loc_code']").selectOption({index:2});
    await page.waitForTimeout(3000)
    console.log("Dropdown value selected");
    await frame.locator("//input[@id='loc_name']").fill("som")
    await frame.getByRole('button',{name:'Search'}).click();
    await page.waitForTimeout(3000);
    await frame.locator("(//input[@class='checkbox'])[2]").check();
    console.log("checkbox checked")
    await page.waitForTimeout(3000);
    await frame.getByRole('button',{name:'Delete'}).click();
    await page.waitForTimeout(3000);

    await page.locator("text=Logout").click();
    await page.waitForTimeout(2000)

})