import { Page, Locator } from "@playwright/test";
import { LogoutPage } from "../pages/LogoutPage"


export class MyAccountPage {
    private readonly page: Page;
    private readonly myAccountTitle: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myAccountTitle = page.locator('h2:has-text("My Account")');
        this.logoutLink = page.locator("a.list-group-item:has-text('Logout')");
    }

    async getPageTitle() {
        return (await this.page.title())
    }


     async clickLogout(): Promise<LogoutPage> {
        await this.logoutLink.click();
        return new LogoutPage(this.page);
    }
}