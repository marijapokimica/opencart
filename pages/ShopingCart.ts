import { Page, Locator } from "@playwright/test";

export class ShopingCart {
    private readonly page: Page;
    private readonly totalPrice: Locator;
    private readonly checkoutBtn: Locator;


    constructor(page: Page) {
        this.page = page;
        this.totalPrice = page.locator("(//table[@class='table table-bordered'])[3]");
        this.checkoutBtn = page.locator("a.btn.btn-primary");
    }

    async getTotalPrice(): Promise<string | null> {
        return (await this.totalPrice.textContent())?.trim() ?? '';

    }

    async clickCheckoutButton() {
        await this.checkoutBtn.click();
    }
}