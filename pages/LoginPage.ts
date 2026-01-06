import { Page, Locator } from "@playwright/test";

export class LoginPage {

    private readonly page;
    private readonly eMail;
    private readonly password;
    private readonly loginBtn;
    private readonly txtErrorMassage;

    constructor(page: Page) {
        this.page = page;
        this.eMail = page.locator("#input-email");
        this.password = page.locator("#input-password");
        this.loginBtn = page.locator("input[value='Login']");
        this.txtErrorMassage = page.locator("div.alert.alert-danger");
    }

    async typeEmail(email: string) {
        await this.eMail.fill(email)
    }

    async typePassword(password: string) {
        await this.password.fill(password)
    }

    async clickLogin() {
        await this.loginBtn.click();
    }

    async getLoginErrorMessage(): Promise<null | string> {
        return (await this.txtErrorMassage.textContent() ?? '');
    }

}