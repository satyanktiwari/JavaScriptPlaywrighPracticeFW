//import test and expect
//import commonActions

import {test,expect} from '@playwright/test';
import CmActionsPracticeVOne from '../utils/CmActionsPracticeVOne';

export default class LoginpageVersionOne{
    constructor(page){
        this.page = page;
        this.actions = new CmActionsPracticeVOne(page);
        // selectors
        this.pageHeading = 'h2';
        this.userNameLabel = '#login > div:nth-child(1) label';
        this.passwrodLabel = '#login > div:nth-child(2)  label';
        this.userNameTxtInputField = '#username';
        this.passwordTxtInputFiled = '#password';
        this.loginBtn = 'button[type = "submit"]'
        this.ErrorMessage = '#flash';
    }

    async goToUrl(){
        await this.actions.navigateToUrl("https://the-internet.herokuapp.com/login");
    }

    async getCurrentPageUrl(){
        await this.actions.getCurrentPageUrl();
    }

    async validateUrl(expectedUrlStringtoMatch){
        
        if (!expectedUrlStringtoMatch) {
                throw new Error("Expected URL value was not provided to validateUrl()");
            }
        const actualUrl = await this.getCurrentPageUrl();
        expect(actualUrl).toContain(expectedUrlStringtoMatch);
    }

    async login(userNameValue, passwordValue){
        await this.actions.fill(this.userNameTxtInputField,userNameValue);
        await this.actions.fill(this.passwordTxtInputFiled,passwordValue);
        await this.actions.click(this.loginBtn);
    }

    async validateErrorMessage(expectedMessage){
        const message = await this.actions.getText(this.ErrorMessage);
        expect(message).toContain(expectedMessage)
    }


}