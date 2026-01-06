import { test, expect } from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { MyAccountPage } from "../pages/MyAccountPage";
import { DataProvider } from "../utils/dataProvider";
import { TestConfig } from "../test.config";

const loginDataJsonPath = "C:\\Users\\Mapo1411\\Documents\\opencart\\data\\logindata.json";
const jsonLoginData = DataProvider.getTestDataFromJson(loginDataJsonPath);

for (const data of jsonLoginData) {

    test(`Login test with jsonData ${data.testName}`, async ({ page }) => {

        const config = new TestConfig();
        await page.goto(config.appUrl);
        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);
        const myAccountPage = new MyAccountPage(page);

        await homePage.pressMyAccount();
        await homePage.pressLogin();
        await loginPage.typeEmail(data.email);
        await loginPage.typePassword(data.password);
        await loginPage.clickLogin();
        if (data.expected === 'success') {
            expect(await myAccountPage.getPageTitle()).toContain('My Account');
        }
        else {
            expect(await loginPage.getLoginErrorMessage()).toContain(' Warning: No match for E-Mail Address and/or Password.');

        }

    });
}

const loginDataCSVPath = "C:\\Users\\Mapo1411\\Documents\\opencart\\data\\logindata.csv";
const csvLoginData = DataProvider.getTestDataFromCsv(loginDataCSVPath);

for (const data of csvLoginData) {

    test(`Login test with csvData ${data.testName}`, async ({ page }) => {

        const config = new TestConfig();
        await page.goto(config.appUrl);
        const homePage = new HomePage(page);
        const loginPage = new LoginPage(page);
        const myAccountPage = new MyAccountPage(page);

        await homePage.pressMyAccount();
        await homePage.pressLogin();
        await loginPage.typeEmail(data.email);
        await loginPage.typePassword(data.password);
        await loginPage.clickLogin();
        if (data.expected === 'success') {
            expect(await myAccountPage.getPageTitle()).toContain('My Account');
        }
        else {
            expect(await loginPage.getLoginErrorMessage()).toContain(' Warning: No match for E-Mail Address and/or Password.');

        }
    });
}