import {chromium, firefox, test} from '@playwright/test';


test('TC003',async()=>{
    const browser = await firefox.launch({headless: false})
    const page = await browser.newPage();
    await page.goto('https://ctcorphyd.com/SureshIT/login.php')
    console.log("application opened")
    await page.waitForTimeout(3000)
})