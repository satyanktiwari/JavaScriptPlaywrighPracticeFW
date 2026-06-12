import { test, expect } from '@playwright/test';
import { error } from "node:console";


export default class CmActionsPracticeVOne{
    constructor(page){
        this.page = page;
    }

    // helper methods
    /**
     * navigation utilities
     */
     
     /**
      * goToUrl
     * @param {String} url
     */
    async navigateToUrl(url){
        await this.page.goto(url);
    }
    // navigate back
   
    async naivgateBack(){
        const navigatedback = await this.page.goBack({waitUntil: 'domcontentloaded'});
        if(!navigatedback){
            throw new Error('No backward navigation available')
        }
    }
    
   //navigate forward
    async navigateForward(){
        const navigatedForward = await this.page.goForward({waitUntil: 'domcontentloaded'});
        if(!navigatedForward){
            throw new Error('No forward navigation available')
        }
    }

    async getCurrentPageUrl(){
        return this.page.url();
    }

    // fill
    async fill(selector , textToBeEntered){
        await this.page.fill(selector, textToBeEntered);
    }

    async click(selector){
        await this.page.click(selector);
    }

    async check(selector){
        await this.page.locator(selector).check();
    }

    async getText(selector){
        return this.page.textContent(selector);
        
    }

    async check(selector){
        await this.page.locator.check(selector);
    }

    async getAllInnertexts(selector){
        return this.page.locator(selector).allInnerTexts();
    }

    /**
     * E.g. there are multiple links and user wants to click
     * on a specific link using linktext - home page of theInternet
     * Takes selector and textToFind as parameter and returns the text
     * if found
     * @param {*} selector 
     * @param {String} textToFind 
     * @returns {String} text
     */

    async getSpecificTextFromArrayOftext(selector, textToFind){
        let textArr = this.getAllInnertexts(selector);
       try {
         for(value of textArr){
            if(value === textToFind){
                return value;
            }else{
                console.log("Text not found");
                return null
            }
        }
       } catch (error) {
         throw new Error("Text not found");
       }
    }








}