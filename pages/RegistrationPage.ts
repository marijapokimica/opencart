import { Page, Locator } from "@playwright/test";

export class RegistrationPage {

    private readonly page: Page;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly passwordConfirm: Locator;
    private readonly policyCheckbox: Locator;
    private readonly continueBtn: Locator;
    private readonly confirmationMsg: Locator;

    constructor(page: Page) {

        this.page = page;
        this.firstName = page.locator("#input-firstname");
        this.lastName = page.locator("#input-lastname");
        this.email = page.locator("#input-email");
        this.telephone = page.locator("#input-telephone");
        this.password = page.locator("#input-password");
        this.passwordConfirm = page.locator("#input-confirm");
        this.policyCheckbox = page.locator("input[name='agree']");
        this.continueBtn = page.locator("input[value='Continue']");
        this.confirmationMsg = page.locator("h1:has-text('Your Account Has Been Created!')");
    }

    async typeFirstName(firstname: string): Promise<void> {
        await this.firstName.fill(firstname);
    }

    async typeLastName(lastname: string): Promise<void> {
        await this.lastName.fill(lastname);
    }

    async typeEmail(email: string): Promise<void> {
        await this.email.fill(email);
    }


    async typeTelephone(telephone: string): Promise<void> {
        await this.telephone.fill(telephone);
    }


    async typePassword(password: string): Promise<void> {
        await this.password.fill(password);
    }

    async typePasswordConfirm(passwordConfirm: string): Promise<void> {
        await this.passwordConfirm.fill(passwordConfirm);
    }

    async tickPolicyCheckbox(): Promise<void> {
        await this.policyCheckbox.check();
    }

    async pressContinue(): Promise<void> {
        await this.continueBtn.click();
    }

async getConfirmationMessage(): Promise<string> {
    return (await this.confirmationMsg.textContent()) ?? '';
}



}