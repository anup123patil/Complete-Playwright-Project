import {test} from '@playwright/test'

test('Window Handle', async({browser})=>{
    const context = await browser.newContext();
    const tab1 = await context.newPage();

    await tab1.goto("C:\\Users\\DELL\\Downloads\\multiplewindows.html")
    await tab1.waitForTimeout(3000)
    console.log("First tab opened")

    const [tab2] = await Promise.all([

        context.waitForEvent("page"),
        tab1.getByRole('button', {name:"window2"}).click()
    ])

    await tab2.waitForLoadState();
    await tab2.waitForTimeout(3000)
    console.log("Second tab opened")

    const [tab3] = await Promise.all([
        context.waitForEvent("page"),
        tab1.getByRole('button', {name:"window3"}).click()

    ])
      await tab3.waitForLoadState();
      await tab3.waitForTimeout(3000)
      console.log("3rd tab opened")

      await tab1.bringToFront();
      await tab1.waitForTimeout(3000)
      console.log("Navigated to first tab")

      await tab2.bringToFront();
      await tab2.waitForTimeout(3000)
      console.log("Navigated to 2nd tab")
})
    