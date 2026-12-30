
import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

export class VerifyPage extends  BasePage{

    static async verifyTitle(expectedTitle: string){
        await expect(this.page).toHaveTitle(expectedTitle);
        console.log("Title Verified");
    }
}