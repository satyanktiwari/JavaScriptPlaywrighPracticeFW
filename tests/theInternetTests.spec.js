import { expect, test } from '@playwright/test'
import PomManager from '../pages/PomManager'

/** @type {PomManager} */
let pomManager;

test.describe('Test TheInterNet pages', () => {

    test.beforeEach(async ({ page }) => {
        pomManager = new PomManager(page);
    })

    test.afterEach(async ({ page }) => {
        await page.close();
    })

    test('Test should login with valid credentials', async () => {
        await pomManager.loginPage.navigateToUrl();
        await pomManager.loginPage.validateUrl("https://the-internet.herokuapp.com/login");
        await pomManager.loginPage.login("tomsmith", "SuperSecretPassword!");
        await pomManager.securePage.verifySuccessMessage("You logged into a secure area!")

    })

    test('Test should not login with invalid credentials', async () => {
        await pomManager.loginPage.navigateToUrl();
        await pomManager.loginPage.login("invalid", "SuperSecretPassword!");
        let errorMessage = await pomManager.loginPage.getMessage();
        expect(errorMessage).toContain("Your username is invalid!");


    })

    test('Test validates the count of links on the home page', async () => {
        await pomManager.homePage.navigateToHomePage();
        await pomManager.homePage.VerifyTotalLinkCount(44);
    })

    test('Test prints the link text for all elements to the console', async () => {
        await pomManager.homePage.navigateToHomePage();
        await pomManager.homePage.printAllLinkTexts();
    })

    test('Validate A/B Testing', async () => {
        await pomManager.homePage.navigateToHomePage();
        await pomManager.homePage.verifyLinkIsVisible(true);
        await pomManager.homePage.clicOnLink('A/B Testing');
        await pomManager.aBtestingPage.validatePageHeader();
    })

    test('Validate Sortable Data Tables page headers and row counts', async () => {
        await pomManager.homePage.navigateToHomePage();
        await pomManager.homePage.clicOnLink('Sortable Data Tables');

        await pomManager.sortableDataTablesPage.validatePageHeader();

        const expectedHeaders = ['Last Name', 'First Name', 'Email', 'Due', 'Web Site', 'Action'];

        const table1Headers = await pomManager.sortableDataTablesPage.getTableHeaders('#table1');
        const table2Headers = await pomManager.sortableDataTablesPage.getTableHeaders('#table2');
        expect(table1Headers).toEqual(expectedHeaders);
        expect(table2Headers).toEqual(expectedHeaders);

        const table1Rows = await pomManager.sortableDataTablesPage.getRowCount('#table1');
        const table2Rows = await pomManager.sortableDataTablesPage.getRowCount('#table2');
        expect(table1Rows).toBe(4);
        expect(table2Rows).toBe(4);
    })

    test('Validate first row data in both sortable tables', async () => {
        await pomManager.sortableDataTablesPage.navigateToPage();

        const firstRowTable1 = await pomManager.sortableDataTablesPage.getRowData('#table1', 1);
        expect(firstRowTable1).toEqual({
            lastName: 'Smith',
            firstName: 'John',
            email: 'jsmith@gmail.com',
            due: '$50.00',
            website: 'http://www.jsmith.com'
        });

        const firstRowTable2 = await pomManager.sortableDataTablesPage.getRowData('#table2', 1);
        expect(firstRowTable2).toEqual({
            lastName: 'Smith',
            firstName: 'John',
            email: 'jsmith@gmail.com',
            due: '$50.00',
            website: 'http://www.jsmith.com'
        });
    })


})