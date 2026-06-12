import { expect } from "@playwright/test";
import CommonActions from "../utils/CommonActions";

export default class TablesPractice{
    constructor(page){
        this.action = new CommonActions(page);
        this.pageHeader = 'h3'
        this.tableOne ='#table1'
        this.tableTwo = '#table2'
    }

    async getTableHeaders(tableLocator){
        const headers = await this.action.page.locator(`${tableLocator} th`).allTextContents()
        return headers.map((text)=>text.trim())
    }
}