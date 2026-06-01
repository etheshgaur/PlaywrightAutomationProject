import { Locator, Page } from "@playwright/test";
import {BasePage} from "./BasePage";
import { Logger } from '../utils/Logger';
import { expect } from '@playwright/test';

export class HomePage extends BasePage{
    myInfo: Locator;
    firstname: Locator;
    lastname: Locator;
    submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.myInfo = page.locator("span:text('My Info')");
        this.firstname = page.locator("input[name='firstName']");
        this.lastname = page.locator("input[name='lastName']");
        this.submitButton= page.locator("button[type='submit']");
    }

    async clickMyInfo() {
        await expect(this.myInfo).toBeVisible({ timeout: 60000 });
        await this.myInfo.click();
    }

    async setFirstName(firstName: string) {
    await this.firstname.clear();
    await this.firstname.fill(firstName);
    Logger.green(`First Name: ${firstName}`);
}

    async setLastName(lastName: string) {
    await this.lastname.clear();
    await this.lastname.fill(lastName);
    Logger.green(`Last Name: ${lastName}`);
}

    async clickSubmit() {
        await this.submitButton.click();
    }
    
}


