import { Locator, Page } from "@playwright/test";

export class LoginPage {
    readonly page: Page
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator
    readonly forgottenPasswordButton: Locator
    readonly firstConnexionButton: Locator
    readonly rememberMeCheckbox: Locator

    constructor(page:Page){
        this.page = page;
        this.usernameInput = page.locator(`//input[@id="email"]`);
        this.passwordInput = page.locator(`//input[@id="password"]`);
        this.loginButton = page.locator(`//button[@type="submit"]`);
        this.forgottenPasswordButton = page.locator(`//a[@href="/forgot-password"]`);
        this.firstConnexionButton = page.locator(`//button[text()="Créer un compte professionnel"]`); // fragile pas basé sur un id
        this.rememberMeCheckbox = page.locator(`//input[@id="remember-me"]`);
    }




    async enterUsername(username: string) {
        this.usernameInput.fill(username);
    }

    async enterPassword(password: string) {
        this.passwordInput.fill(password);
    }

    async clickLogin() {
        this.loginButton.click();
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async clickForgottenPassword() {
        this.forgottenPasswordButton.click();
    }

    async clickFirstConnexion() {
        this.firstConnexionButton.click();
    }

    async toggleRememberMe() {
        this.rememberMeCheckbox.check();
    }

    async isRememberMeChecked(): Promise<boolean> {
        return this.rememberMeCheckbox.isChecked();
    }

}