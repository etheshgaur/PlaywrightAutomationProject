import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

Given('user open page {string}', async ({ loginPage }, url: string) => {
  await loginPage.navigate(url);
});

When('I enter valid username {string} and password {string}', async ({ loginPage }, username: string, password: string) => {

    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
  }
);

When('I click the login button', async ({ loginPage }) => {
  await loginPage.loginButton.click();
});

Then('I should be redirected to the dashboard', async ({ page }) => {
  await expect(page).toHaveURL(/dashboard/);
});

Then('I should not be redirected to the dashboard', async ({ loginPage }) => {
    await expect(await loginPage.getInvalidCredentialMessage()).toBe('Invalid credentials');
});