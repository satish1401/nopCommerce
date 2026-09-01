//https://demo.nopcommerce.com/login?returnUrl=%2F
import { Page, expect, Locator } from "@playwright/test"
export class LoginPage
{
    readonly page:Page;
    readonly email:Locator;
    readonly password:Locator;
    readonly loginBtn:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.loginBtn=page.locator("//button[@type='submit' and text()='Log in']");
    }

    async gotoLoginPage()//navigate to login page
    {
        await this.page.goto("https://demo.nopcommerce.com/login?returnUrl=%2Fcomputers");
    }
}