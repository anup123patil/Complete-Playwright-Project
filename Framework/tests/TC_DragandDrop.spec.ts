import {test} from '@playwright/test'

test('Validate Drag and Drop', async ({page})=>{

    await page.goto("https://jqueryui.com/droppable/");

    const frame = page.frameLocator("//iframe[@class='demo-frame']")
    await frame.locator("#draggable").dragTo(frame.locator('#droppable'))

    await page.waitForTimeout(3000)
    console.log("Drag and Drop action completed")
})





