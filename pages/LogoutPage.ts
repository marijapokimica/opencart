import { Page, Locator } from "@playwright/test";
import { HomePage } from "./HomePage";

export class LogoutPage {
    private readonly page: Page;
    private readonly continueBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.continueBtn = page.locator('.btn.btn-primary');
    }

    async getPageTitle() {
        return await this.page.title();
    }

    async clickContinue() : Promise<HomePage>{
        await this.continueBtn.click();
        return new HomePage(this.page);
    }
}