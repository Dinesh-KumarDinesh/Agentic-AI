import { VerifyURL } from '../utils/testdata.json';
import { HomePageLocators } from '../utils/locators.json';

export class LoginPage {

    constructor(page) {
        this.page = page;
        this.LoginButton = HomePageLocators.LoginButton;
        this.LoginURL = VerifyURL.LoginURL;
    }

}
