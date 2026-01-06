import { test, expect } from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyAccountPage } from "../pages/MyAccountPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { TestConfig } from "../test.config"

let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;
let config: TestConfig;
let searchResultsPage: SearchResultsPage;

test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    page.goto(config.appUrl);
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
    searchResultsPage = new SearchResultsPage(page);
});

test('Login test @master @regression', async ({ }) => {
    homePage.enterProductName(config.productName);
    homePage.clickSearch();
    expect(searchResultsPage.productExists(config.productName)).toBeTruthy();
});