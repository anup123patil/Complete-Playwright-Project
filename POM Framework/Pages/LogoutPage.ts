// element and methods of Logout Page

import { BasePage } from "./BasePage"

export class LogoutPage extends BasePage{

    //elements of Logout page
    private static link_logout = "//a[text()='Logout']"


    //****elements of Logout page

    static async logout(){
        await this.page.click(this.link_logout)
        console.log("application closed")
    }
}