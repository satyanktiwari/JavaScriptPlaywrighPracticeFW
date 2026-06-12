import { createBdd } from "playwright-bdd";
// import { expect } from "@playwright/test";
import {test} from './fixtures.js';
import BasePagemanager from "../pagesVersionOne/BasePageManager.js";
import JsonHandler from "../utils/JsonHandler.js";
import theInternetcreds from "../json/theInternetcreds.json"
import LoginpageVersionOne from "../pagesVersionOne/LoginPageVersionOne.js";

const {Given, When, Then} = createBdd(test);

let jsonProperty = JsonHandler.jsonFileHandler(theInternetcreds);

Given('I am on the login page', async ({basePageManager}) => {
    await basePageManager.loginPageVersionOne.goToUrl();
    console.log(jsonProperty.loginPage.expectedUrl)
    // await basePageManager.loginPageVersionOne.validateUrl(jsonProperty.loginPage.expectedUrl);
});

When('I enter username and password which is invalid', async ({basePageManager}) => {
    await basePageManager.loginPageVersionOne.login(jsonProperty.credentials.invalidUsername,jsonProperty.credentials.invalidPassword);
});

Then('I should see an error', async ({basePageManager}) => {
    await basePageManager.loginPageVersionOne.validateErrorMessage(jsonProperty.loginPage.errorMessage);
});