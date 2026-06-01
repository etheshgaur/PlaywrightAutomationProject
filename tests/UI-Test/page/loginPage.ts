import { Locator, Page } from "@playwright/test";
import {BasePage} from "./BasePage";

export class LoginPage extends BasePage{
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    errorMessage: Locator;
    invalidCredentialMessage: Locator;
    
    constructor(page: Page) {
        super(page);
        this.page = page;
        this.usernameInput = page.locator("input[placeholder='Username']");
        this.passwordInput = page.locator("input[placeholder='Password']");
        this.loginButton = page.locator("button[type='submit']");
        this.errorMessage = page.locator("span:text('Required')"); 
        this.invalidCredentialMessage = page.locator("P:text('Invalid credentials')");
    }

    async enterUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async navigate(url: string) {
        await this.page.goto(url);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
    async getInvalidCredentialMessage() {
        return await this.invalidCredentialMessage.textContent();
    }

 }