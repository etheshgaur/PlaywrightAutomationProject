import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { HomePage } from '../page/HomePage';

const { Given, When, Then } = createBdd(test);

Given('I am on the My Info page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickMyInfo();

});

When('user fetch First name {string} and Last name {string}', async ({ page }, firstName: string, lastName: string) => {
    const homePage = new HomePage(page);
    await homePage.setFirstName(firstName);
    await page.pause();
    await homePage.setLastName(lastName);
    await homePage.clickSubmit();
});