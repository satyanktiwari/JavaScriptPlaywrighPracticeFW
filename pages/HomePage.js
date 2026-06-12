import { expect } from "@playwright/test";
import CommonActions from "../utils/CommonActions";

export default class HomePage {
    constructor(page) {
        this.action = new CommonActions(page);
        this.listOfPageLinks = 'ul li a';

        this.aBTestingLnkTxt = 'A/B Testing';
        this.addRemoveElementsLnkText = '';
        this.basicAuth = 'Basic Auth';
        this.brokenImages = 'Broken Images';
        this.challengingDO = 'Challenging DOM';
        this.checkboxes = 'Checkboxes';
        this.contextMenu = 'Context Menu';
        this.digestAuthent = 'Digest Authentication';
        this.disappearingE = 'Disappearing Elements';
        this.dragAndDrop = 'Drag and Drop';
        this.dropdown = 'Dropdown';
        this.dynamicConten = 'Dynamic Content';
        this.dynamicContro = 'Dynamic Controls';
        this.dynamicLoadin = 'Dynamic Loading';
        this.entryAd = 'Entry Ad';
        this.exitIntent = 'Exit Intent';
        this.fileDownload = 'File Download';
        this.fileUpload = 'File Upload';
        this.floatingMenu = 'Floating Menu';
        this.forgotPasswor = 'Forgot Password';
        this.formAuthentic = 'Form Authentication';
        this.frames = 'Frames';
        this.geolocation = 'Geolocation';
        this.horizontalSli = 'Horizontal Slider';
        this.hovers = 'Hovers';
        this.infiniteScrol = 'Infinite Scroll';
        this.inputs = 'Inputs';
        this.jQueryUiMenu = 'JQuery UI Menus';
        this.javaScriptAle = 'JavaScript Alerts';
        this.javaScriptOnl = 'JavaScript onload event error';
        this.keyPresses = 'Key Presses';
        this.largeDeepD = 'Large & Deep DOM';
        this.multipleWindo = 'Multiple Windows';
        this.nestedFrames = 'Nested Frames';
        this.notificationM = 'Notification Messages';
        this.redirectLink = 'Redirect Link';
        this.secureFileDo = 'Secure File Download';
        this.shadowDom = 'Shadow DOM';
        this.shiftingConte = 'Shifting Content';
        this.slowResources = 'Slow Resources';
        this.sortableData = 'Sortable Data Tables';
        this.statusCodes = 'Status Codes';
        this.typos = 'Typos';
        this.wysiwygEditor = 'WYSIWYG Editor';
    }

    async navigateToHomePage() {

        await this.action.navigateToUrl('https://the-internet.herokuapp.com/');
    }

    async lengthOfLinks() {
        const links = await this.action.page.$$(this.listOfPageLinks);
        return links.length;
    }

    async VerifyTotalLinkCount(expectedCount) {
        const actualCount = await this.lengthOfLinks();
        expect(actualCount).toBe(expectedCount);
    }

    async printAllLinkTexts() {
        const links = await this.action.page.$$(this.listOfPageLinks);
        // for of loop to print the text of each link
        for (let key of links) {
            let linktext = (await key.textContent()).trim();
            console.log(linktext);
        }
    }

    async verifyLinkIsVisible(expectedVisibility){
        let isVisible = await this.action.linkIsVisible(this.aBTestingLnkTxt)
        expect(isVisible).toBe(expectedVisibility)

    }

    async clicOnLink(linkNameToBeClicked) {
        await this.action.clickOnLink(this.listOfPageLinks, linkNameToBeClicked);
    }
}