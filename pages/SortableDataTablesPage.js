import { expect } from '@playwright/test'
import CommonActions from '../utils/CommonActions'

export default class SortableDataTablesPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.action = new CommonActions(page);
        this.pageHeader = 'h3';
        this.table1 = '#table1';
        this.table2 = '#table2';
    }

    async navigateToPage() {
        await this.action.navigateToUrl('https://the-internet.herokuapp.com/tables');
    }

    async validatePageHeader() {
        const header = (await this.action.getText(this.pageHeader)).trim();
        expect(header).toBe('Data Tables');
    }


    /**
     *
     * Returns an array of column headers from the table
     * @param {*} tableSelector
     * @returns {Promise<string[]>} Array of trimmed column header texts
     *  headers.map(text => text.trim());
     * @memberof SortableDataTablesPage
     */
    async getTableHeaders(tableSelector) {
        const headers = await this.action.page.locator(`${tableSelector} thead th`).allTextContents();
        return headers.map((text) => text.trim());
        // below cant be used as expected does not have this structure
        // return {
        //     header1: headers[0]?.trim(),
        //     header2: headers[1]?.trim(),
        //     header3: headers[2]?.trim(),
        //     header4: headers[3]?.trim(),
        //     header5: headers[4]?.trim(),
        //     header6: headers[5]?.trim()
        // }
    }

    /**     
    * Returns the number of data rows present in the table body.
    *
    * @param {string} tableSelector - CSS selector for the table
    * @returns {Promise<number>} Number of rows in the table body

     */
    async getRowCount(tableSelector) {
        return await this.action.page.locator(`${tableSelector} tbody tr`).count();
    }

    /**
     * 
    * @returns {Promise<{
    *   lastName: string | undefined,
    *   firstName: string | undefined,
    *   email: string | undefined,
    *   due: string | undefined,
    *   website: string | undefined
    * }>} Row data as a structured object
     * @param {string} tableSelector
     * @param {number} rowNumber 1-based row index
     */
    async getRowData(tableSelector, rowNumber) {
        const cells = await this.action.page
            .locator(`${tableSelector} tbody tr`)
            .nth(rowNumber - 1)
            .locator('td')
            .allTextContents();

        return {
            lastName: cells[0]?.trim(),
            firstName: cells[1]?.trim(),
            email: cells[2]?.trim(),
            due: cells[3]?.trim(),
            website: cells[4]?.trim()
        };
    }

}