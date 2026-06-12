// Generated from: features\LoginPage.feature
import { test } from "../../steps/fixtures.js";

test.describe('Login to internet', () => {

  test('Login with invalid credentials', async ({ Given, When, Then, basePageManager }) => { 
    await Given('I am on the login page', null, { basePageManager }); 
    await When('I enter username and password which is invalid', null, { basePageManager }); 
    await Then('I should see an error', null, { basePageManager }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\LoginPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I enter username and password which is invalid","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should see an error","stepMatchArguments":[]}]},
]; // bdd-data-end