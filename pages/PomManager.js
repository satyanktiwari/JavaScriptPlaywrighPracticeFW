/**
 * this is the base class to initialize the page classes
 * @param {import('@playwright/test').Page} page
 */

import LoginPage from '../pages/LoginPage.js'
import SecurePage from '../pages/SecurePage.js'
import HomePage from './HomePage.js';
import ABTestingPage from './ABTestingPage.js';
import SortableDataTablesPage from './SortableDataTablesPage.js';

export default class PomManager {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        /** @type {LoginPage} */
        this.loginPage = new LoginPage(page);
        /** @type {SecurePage} */
        this.securePage = new SecurePage(page);
        /** @type {HomePage} */
        this.homePage = new HomePage(page);
        /** @type {ABTestingPage} */
        this.aBtestingPage = new ABTestingPage(page);
        /** @type {SortableDataTablesPage} */
        this.sortableDataTablesPage = new SortableDataTablesPage(page);

    }
}