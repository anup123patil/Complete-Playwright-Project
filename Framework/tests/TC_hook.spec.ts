import {test} from '@playwright/test'

//test('TC_Hooks', async({page})=>{

    test.beforeAll(async()=>{
        console.log("application opened");
    })

    test.afterAll(async()=>{
        console.log("application opened")
    })

    test.beforeEach(async()=>{
        console.log("Executed before each test method")
    })

    test.afterEach(async()=>{
        console.log("execute after each test method")
    })

    test("TC01", async()=>{
        console.log("TC01 executed")
    })

    test("TC02", async()=>{
        console.log("TC02 executed")
    })

    test("TC03", async()=>{
        console.log("TC03 executed")
    })

    test("TC04", async()=>{
        console.log("TC04 executed")
    })

//})