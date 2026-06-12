// Generated from: features\TheInternetLogin.feature
import { test } from "../../steps/fixtures.js";

test.describe('Login to internet', () => {

  test('Login with valid credentials', async ({ Given, When, Then, pomManager }) => { 
    await Given('I am on the internet login page', null, { pomManager }); 
    await When('I enter valid username and password', null, { pomManager }); 
    await Then('I should be logged in successfully', null, { pomManager }); 
  });

  test('Login with invalid credentials', async ({ Given, When, Then, pomManager }) => { 
    await Given('I am on the internet login page', null, { pomManager }); 
    await When('I enter invalid username and password', null, { pomManager }); 
    await Then('I should not be logged in', null, { pomManager }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\TheInternetLogin.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the internet login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I enter valid username and password","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should be logged in successfully","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the internet login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I enter invalid username and password","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should not be logged in","stepMatchArguments":[]}]},
]; // bdd-data-end