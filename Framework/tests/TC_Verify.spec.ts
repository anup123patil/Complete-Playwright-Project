import {test, expect} from '@playwright/test'
test('TC_Verify', async({page})=>{
let url: string ="https://ctcorphyd.com/SureshIT/login.php";
let username: string="sureshit";
let password: string="sureshit";
let pageTitle: string="SureshIT";


// --Test
await page.goto(url);
console.log("Application Opened");
await expect(page.locator("//td[text()='Login Name : ']")).toBeVisible();
console.log("Login lable is visible");

await expect(page.locator("//td[text()='Password : ']")).toBeVisible();
console.log("password lable is visible");

await page.locator("//input[@name='txtUserName']").fill(username)
await page.locator("//input[@name='txtPassword']").fill(password)

await expect(page.locator("//input[@name='Submit']")).toBeEnabled();
console.log("Login Button is enabled")

await page.waitForTimeout(3000)

await page.locator("//input[@name='Submit']").click();

await expect(page).toHaveTitle(pageTitle)
console.log("Page Title is verified")

await page.locator("//a[text()='Logout']").click();
console.log("Logout completed")




})