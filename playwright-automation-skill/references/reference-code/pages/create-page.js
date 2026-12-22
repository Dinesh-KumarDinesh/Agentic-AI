import { VerifyTitle, VerifyURL } from '../utils/testdata.json';
import { CreatePageLocators } from '../utils/locators.json';

export class CreatePage {

    constructor(page) {
        this.page = page;
        this.CreateAccount = CreatePageLocators.CreateAccount;
        this.RetirementPlan = CreatePageLocators.RetirementPlan;
        this.CreateAnAccount = CreatePageLocators.CreateAnAccount;
        this.CreateAccountURL = VerifyURL.CreateAccountURL;
        this.CreateAnAccountTitle = VerifyTitle.CreateAnAccountTitle;
    }

}
