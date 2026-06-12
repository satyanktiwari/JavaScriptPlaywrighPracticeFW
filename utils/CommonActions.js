// import { expect } from '@playwright/test'

export default class CommonActions {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    // url
    /**
     * @param {string} url
     */
    async navigateToUrl(url) {
        await this.page.goto(url)
    }

    async isOn() {
        return this.page.url();
    }


    // fill
    /**
     * @param {string} selector
     * @param {string} textToBeEntered
     */
    async fill(selector, textToBeEntered) {
        await this.page.fill(selector, textToBeEntered)

    }

    // click
    /**
     * @param {string} selector
     */
    async clickOnElement(selector) {
        await this.page.click(selector);
    }

    // getMessage
    /**
     * @param {string} selector
     */
    async getText(selector) {
        return await this.page.textContent(selector)
    }

    // write a switch statement in which I can pass the role and name
    /**
     * @param {any} role
     * @param {any} name
     */
    async clickOnRole(role, name) {
        switch (role) {
            case 'button':
                await this.page.click(`button:has-text("${name}")`);
                break;
            case 'link':
                await this.page.click(`a:has-text("${name}")`);
                break;
            case 'input':
                await this.page.click(`input[placeholder="${name}"]`);
                break;
            default:
                throw new Error(`Role ${role} is not supported`);
        }
    }


    /**
 * @param {string} SelectorForlistOFLinks
 * @param {string} linkText
 */
    async clickOnLink(SelectorForlistOFLinks, linkText) {
        const textOfAllLinks = await this.page.locator(SelectorForlistOFLinks).allTextContents();
        // avoid duplicates by using set
        const uniqueLinks = new Set(textOfAllLinks);
        for (const text of uniqueLinks) {
            if (text.trim() === linkText) {
                await this.page.click(`a:has-text("${linkText}")`);
                break;
            }
        }
    }

    async linkIsVisible(linkText) {
        const link = await this.page.locator(`a:has-text("${linkText}")`);
        return await link.isVisible();
    }

}