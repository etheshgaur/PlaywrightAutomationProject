import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../page/loginPage';

type LoginFixtures = {
  loginPage: LoginPage;
}

export const test = base.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page); 
    await use(loginPage);
  },
}); 
