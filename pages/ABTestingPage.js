import { expect } from "@playwright/test";
import CommonActions from "../utils/CommonActions";

export default class ABTestingPage{
    constructor(page){
        this.action = new CommonActions(page);
        this.headerText = 'h3'
        this.expectedPageHeaderPrefix = 'A/B Test'
    }

    async navigateToUrl(){
        await this.action.navigateToUrl("https://the-internet.herokuapp.com/abtest");
    }

    async getPageHeader(){
        return await this.action.getText(this.headerText);
    }

    async validatePageHeader(){
        let actualPageHeader = (await this.getPageHeader()).trim();
        expect(actualPageHeader).toContain(this.expectedPageHeaderPrefix);
    }
}
