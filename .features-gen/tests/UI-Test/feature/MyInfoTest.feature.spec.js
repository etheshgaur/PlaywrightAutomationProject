// Generated from: tests\UI-Test\feature\MyInfoTest.feature
import { test } from "../../../../tests/UI-Test/fixture/fixtures.ts";

test.describe('Collect My data from my info page', () => {

  test.beforeEach('Background', async ({ Given, When, Then, And, loginPage, page }, testInfo) => { if (testInfo.error) return;
    await Given('user open page "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"', null, { loginPage }); 
    await When('I enter valid username "Admin" and password "admin123"', null, { loginPage }); 
    await And('I click the login button', null, { loginPage }); 
    await Then('I should be redirected to the dashboard', null, { page }); 
  });
  
  test('Collect my data from my info page', { tag: ['@myinfo'] }, async ({ Given, When, page }) => { 
    await Given('I am on the My Info page', null, { page }); 
    await When('user fetch First name "ET" and Last name "G"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI-Test\\feature\\MyInfoTest.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":10,"tags":["@myinfo"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user open page \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","isBg":true,"stepMatchArguments":[{"group":{"start":15,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":16,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I enter valid username \"Admin\" and password \"admin123\"","isBg":true,"stepMatchArguments":[{"group":{"start":23,"value":"\"Admin\"","children":[{"start":24,"value":"Admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":44,"value":"\"admin123\"","children":[{"start":45,"value":"admin123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I click the login button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the dashboard","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I am on the My Info page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user fetch First name \"ET\" and Last name \"G\"","stepMatchArguments":[{"group":{"start":22,"value":"\"ET\"","children":[{"start":23,"value":"ET","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":41,"value":"\"G\"","children":[{"start":42,"value":"G","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end