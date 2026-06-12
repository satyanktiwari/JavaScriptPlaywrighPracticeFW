import { createBdd } from "playwright-bdd";
import { expect } from '@playwright/test'
import {test} from './fixtures.js'
import PomManager from "../pages/PomManager.js";
import JsonHandler from "../utils/JsonHandler.js";
import theInternetcreds from "../json/theInternetcreds.json" with {type:"json"}

const { Given, When, Then } = createBdd(test);
// this will handle the credentials
let creds = JsonHandler.jsonFileHandler(theInternetcreds);

Given('I am on the internet login page', async ({ pomManager }) => {
  await pomManager.loginPage.navigateToUrl();
  await pomManager.loginPage.validateUrl('https://the-internet.herokuapp.com/login');
});

When('I enter valid username and password', async ({ pomManager }) => {
  // await pomManager.loginPage.login('tomsmith', 'SuperSecretPassword!');
  await pomManager.loginPage.login(creds.credentials.username, creds.credentials.password);
});

Then('I should be logged in successfully', async ({ pomManager }) => {
    // await pomManager.loginPage.login('invalid', 'SuperSecretPassword!');
  await pomManager.securePage.verifySuccessMessage('You logged into a secure area!');
});

When('I enter invalid username and password', async ({ pomManager }) => {
  await pomManager.loginPage.login(creds.credentials.invalidUsername, creds.credentials.invalidPassword);
});

Then('I should not be logged in', async ({ pomManager }) => {
  const message = await pomManager.loginPage.getMessage();
  expect(message).toContain('Your username is invalid!');
});