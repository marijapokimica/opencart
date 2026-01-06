import { Page, Locator } from "@playwright/test";
import { ProductPage } from "./ProductPage";

export class SearchResultsPage {

    private readonly page: Page;
    private readonly searchHeader: Locator;
    private readonly searchProducts: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.searchHeader = page.locator('#content h1');
        this.searchProducts = page.locator('h4>a');

    }

    async getSearchHeaderText(): Promise<string> {
        return (await this.searchHeader.textContent()) ?? '';
    }

    async productExists(productName: string): Promise<boolean> {
        const count = await this.searchProducts.count();

        for (let i = 0; i < count; i++) {
            const text = (await this.searchProducts.nth(i).innerText()).trim();
            if (text.includes(productName)) {
                return true;
            }
        }
        return false;
    }



    async selectProduct(productName: string): Promise<ProductPage | null> {
        const count = await this.searchProducts.count();
        for (let i = 0; i < count; i++) {
            const product = this.searchProducts.nth(i)
            const text = (await product.innerText()).trim();
            if (text.includes(productName)) {
                await product.click();
                return new ProductPage(this.page);
            }
        }
        return null;
    }

    async getProductCount(): Promise<number> {
        return (await this.searchProducts.count()) ?? 0;
    }
}