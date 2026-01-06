import { test, expect } from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { ProductPage } from "../pages/ProductPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { TestConfig } from "../test.config";

let homePage: HomePage;
let productPage: ProductPage;
let searchResultsPage: SearchResultsPage;

let config: TestConfig;

test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    page.goto(config.appUrl);
    homePage = new HomePage(page);
    searchResultsPage = new SearchResultsPage(page);
    productPage = new ProductPage(page);

});

test('Login test @master @regression', async ({ }) => {
    await homePage.enterProductName(config.productName);
    await homePage.clickSearch();
    expect(searchResultsPage.productExists(config.productName)).toBeTruthy();
    searchResultsPage.selectProduct(config.productName);
    productPage.setQuantity("1");
    productPage.addToCart();
    expect(await productPage.getConfirmationMessageText()).toContain(`Success: You have added ${config.productName} to your shopping cart!×`);

});
