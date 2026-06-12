import { expect } from '@playwright/test'
import CommonActions from '../utils/CommonActions'

export default class SecurePage {

    constructor(page) {
        this.action = new CommonActions(page);

        // selector
        this.pageHeader = 'h2'
        this.flashMessage = '#flash'

    }

    async getSuccessMessage() {
        return await this.action.getText(this.flashMessage);
    }

    async verifySuccessMessage(expectedMessage) {
        let actualMessage = await this.getSuccessMessage();
        expect(actualMessage).toContain(expectedMessage);

    }
}