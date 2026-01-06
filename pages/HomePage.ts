import { Page, Locator } from "@playwright/test";
import { SearchResultsPage } from "./SearchResultsPage";
import { ne, th } from "@faker-js/faker";
import { ShopingCart } from "./ShopingCart";

export class HomePage {

    private readonly page: Page;
    private readonly myAccount: Locator;
    private readonly register: Locator;
    private readonly login: Locator;
    private readonly searchbox: Locator;
    private readonly searchBtn: Locator;
    private readonly itemsButton: Locator;
    private readonly cartLink: Locator

    constructor(page: Page) {

        this.page = page;
        this.myAccount = page.locator("li.dropdown a[title='My Account']");
        this.register = page.locator("a:has-text('Register')");
        this.login = page.locator("a:has-text('Login')");
        this.searchbox = page.locator("input[name = 'search']");
        this.searchBtn = page.locator("div#search .btn-lg");
        this.itemsButton = page.locator(".btn.btn-inverse");
        this.cartLink = page.locator("#top-links a[href*='checkout/cart']")

    }

    async isHomePageExists() {
        let title: string = await this.page.title();
        if (title) {
            return true;
        }
        else {
            return false;
        }
    }

    async pressMyAccount() {
        await this.myAccount.click();
    }

    async pressLogin() {
        await this.login.click();
    }

    async pressRegister() {
        await this.register.click();
    }

    async enterProductName(prodName: string) {
        await this.searchbox.fill(prodName);
    }
    async clickSearch(): Promise<SearchResultsPage> {
        await this.searchBtn.click();
        return new SearchResultsPage(this.page)
    }

    async clickItemsButton() {
        await this.itemsButton.click();
    }

    async openViewCart(): Promise<ShopingCart> {
        await this.cartLink.click();
        return new ShopingCart(this.page);
    }
}