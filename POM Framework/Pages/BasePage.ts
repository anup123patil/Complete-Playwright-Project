//To Provide main page reference to all pages & method of open application

import {Page} from '@playwright/test'

export class BasePage{

    public static page:Page
    static async  openapplication(url : string){
        await this.page.goto(url)

        console.log("Application opened")
    }

}
