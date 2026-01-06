import { Page, Locator } from "@playwright/test";
import { ShopingCart } from "./ShopingCart";


export class ProductPage {
    private readonly page: Page;
    private readonly quantityTxt;
    private readonly addToCartBtn: Locator
    private readonly confirmationMessage: Locator
    private readonly itemsButton: Locator;
    private readonly cartLink: Locator

    constructor(page: Page) {
        this.page = page;
        this.quantityTxt = page.locator("#input-quantity");
        this.confirmationMessage = page.locator(".alert.alert-success.alert-dismissible");
        this.addToCartBtn = page.locator("#button-cart");
        this.itemsButton = page.locator(".btn.btn-inverse");
        this.cartLink = page.locator("#top-links a[href*='checkout/cart']")
    }

    async setQuantity(quantity: string) {
        await this.quantityTxt.clear();
        await this.quantityTxt.fill(quantity);
    }

    async addToCart() {
        await this.addToCartBtn.click();
    }

    async clickItemsButton() {
        await this.itemsButton.click();
    }

    async getConfirmationMessageText(): Promise<string> {
        return (await this.confirmationMessage.textContent())?.trim() ?? '';
    }

    async openViewCart(): Promise<ShopingCart> {
        await this.cartLink.click();
        return new ShopingCart(this.page);
    }
}