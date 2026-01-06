import { test, expect } from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyAccountPage } from "../pages/MyAccountPage";
import { TestConfig } from "../test.config";

let homePage: HomePage;
let loginPage: LoginPage;
let myAccountPage: MyAccountPage;

let config: TestConfig;

test.beforeEach(async ({ page }) => {
    config = new TestConfig();
    page.goto(config.appUrl);
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);

});

test('Login test @master @sanity @regression', async ({ }) => {
    await homePage.pressMyAccount();
    await homePage.pressLogin();
    await loginPage.typeEmail(config.email);
    await loginPage.typePassword(config.password);
    await loginPage.clickLogin();
    expect(await myAccountPage.getPageTitle()).toContain('My Account');
});