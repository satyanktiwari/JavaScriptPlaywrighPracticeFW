import LoginPageVersionOne from "./LoginPageVersionOne";

export default class BasePagemanager{
    constructor(page){
        this.page = page;
         /** @type {LoginPageVersionOne} */
        this.loginPageVersionOne = new LoginPageVersionOne(page);
    }
}