import { test, expect } from "@playwright/test"
import { HomePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { RandomDataUtils } from "../utils/randomDataGenerator";
import { TestConfig } from "../test.config";

let homePage: HomePage;
let registrationPage: RegistrationPage;
let config: TestConfig;

test.beforeEach( async ({ page }) => {
    config = new TestConfig();
    await page.goto(config.appUrl);
    homePage = new HomePage(page);
    registrationPage = new RegistrationPage(page);
});

test.afterEach( async ({ page }) => {
    await page.close();
});

test('register to open cart app @master @sanity @regression', async ({ }) => {

    const password = RandomDataUtils.getRandomPassword();

    await homePage.pressMyAccount();
    await homePage.pressRegister();
    await registrationPage.typeFirstName(RandomDataUtils.getFirstName());
    await registrationPage.typeLastName(RandomDataUtils.getLastName());
    await registrationPage.typeEmail(RandomDataUtils.getEmail());
    await registrationPage.typeTelephone(RandomDataUtils.getPhonenumber())
    await registrationPage.typePassword(password);
    await registrationPage.typePasswordConfirm(password);
    await registrationPage.tickPolicyCheckbox();
    await registrationPage.pressContinue();
    expect(await registrationPage.getConfirmationMessage()).toContain('Your Account Has Been Created!');
})
