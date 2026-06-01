// Generated from: tests\UI-Test\feature\login.feature
import { test } from "../../../../tests/UI-Test/fixture/fixtures.ts";

test.describe('Login', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('user open page "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"', null, { loginPage }); 
  });
  
  test.describe('User can login with valid credentials', () => {

    test('Example #1', { tag: ['@login'] }, async ({ When, Then, And, loginPage, page }) => { 
      await When('I enter valid username "Admin" and password "admin123"', null, { loginPage }); 
      await And('I click the login button', null, { loginPage }); 
      await Then('I should be redirected to the dashboard', null, { page }); 
    });

  });

  test.describe('User can login with invalid credentials', () => {

    test('Example #1', { tag: ['@login'] }, async ({ When, Then, And, loginPage }) => { 
      await When('I enter valid username "Admin" and password "admin"', null, { loginPage }); 
      await And('I click the login button', null, { loginPage }); 
      await Then('I should not be redirected to the dashboard', null, { loginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI-Test\\feature\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":13,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user open page \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","isBg":true,"stepMatchArguments":[{"group":{"start":15,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":16,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I enter valid username \"Admin\" and password \"admin123\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Admin\"","children":[{"start":24,"value":"Admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":44,"value":"\"admin123\"","children":[{"start":45,"value":"admin123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I click the login button","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the dashboard","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":23,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user open page \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","isBg":true,"stepMatchArguments":[{"group":{"start":15,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":16,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I enter valid username \"Admin\" and password \"admin\"","stepMatchArguments":[{"group":{"start":23,"value":"\"Admin\"","children":[{"start":24,"value":"Admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":44,"value":"\"admin\"","children":[{"start":45,"value":"admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I click the login button","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then I should not be redirected to the dashboard","stepMatchArguments":[]}]},
]; // bdd-data-end