import {test} from '@playwright/test'

test ("TC_webtable", async({page})=>{

    await page.goto("file:///C:/Users/DELL/Downloads/WebTable.html");

    let table = await page.locator("//table[@id='idCourse']").textContent();
    console.log(table)
    console.log(" table should be printed")

    let cells = await page.locator("//table[@id='idCourse']/tbody/tr/td").count();
    console.log(cells)

    let rows = await page.locator("//table[@id='idCourse']/tbody/tr").count();
    console.log(rows)

    let collumns = await page.locator("//table[@id='idCourse']/tbody/tr[1]/td").count();
    console.log(collumns)

    let text=await page.locator("//table[@id='idCourse']//tr[3]//td[3]").innerText();
    console.log(text)

    for(let i=1;i<=rows;i++){
        
    let data=await page.locator("//table[@id='idCourse']/tbody/tr["+i+"]").innerText();
    console.log(data)
       
    }
})