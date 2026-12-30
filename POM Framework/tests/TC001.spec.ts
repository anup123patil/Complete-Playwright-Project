import {test} from "@playwright/test"
import { LoginPage} from "../Pages/LoginPage"
import { LogoutPage } from "../Pages/LogoutPage"
import { VerifyPage} from "../Pages/VerifyPage"
import { BasePage } from "../Pages/BasePage";

test("TC001 -Login and Logout", async({page})=>{

    BasePage.page=page
    await BasePage.openapplication("https://ctcorphyd.com/SureshIT/login.php")
    await LoginPage.login("sureshit","sureshit")
    await VerifyPage.verifyTitle("SureshIT")
    await LogoutPage.logout()

});