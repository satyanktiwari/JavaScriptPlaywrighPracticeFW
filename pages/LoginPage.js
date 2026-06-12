import { expect } from '@playwright/test'
import CommonActions from '../utils/CommonActions'

export default class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.action = new CommonActions(page);

        // selector
        this.headingSelector = 'h2';
        this.userNameTxtBoxSelector = 'input#username';
        this.passwordTxtBoxSelector = 'input#password';
        this.loginBtnkSelector = 'button[type="submit"]';
        this.flashSuccessMessage = '#flash';
    }


    // Navigate
    async navigateToUrl() {
        await this.action.navigateToUrl("https://the-internet.herokuapp.com/login");
    }

    async getCurrentpageUrl() {
        return await this.action.isOn();
    }

    async validateUrl(expectedUrl) {
        let actualUrl = await this.getCurrentpageUrl();
        expect(actualUrl).toContain(expectedUrl);
    }

    // Fill
    async login(userNameValue, passwordValue) {
        await this.action.fill(this.userNameTxtBoxSelector, userNameValue);
        await this.action.fill(this.passwordTxtBoxSelector, passwordValue);
        await this.action.clickOnElement(this.loginBtnkSelector)
    }

    async getMessage() {
        return await this.action.getText(this.flashSuccessMessage)
    }


}