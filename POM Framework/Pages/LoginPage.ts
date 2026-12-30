// elements and methods of LoginPage

import{ BasePage } from "./BasePage"

export class LoginPage extends BasePage{

    // object/ elements of Login Page
private static textbox_loginname = "//input[@name='txtUserName']";
private static textbox_password ="//input[@name='txtPassword']";
private static button_Login     = "//input[@name='Submit']";


 // methods  of Login Page

 static async login(username: string, password: string){
    await  this.page.fill(this.textbox_loginname, username)
    await  this.page.fill(this.textbox_password, password)
    await  this.page.click(this.button_Login)

 }

}


