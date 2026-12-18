import { ApplicationURL, VerifyTitle } from '../utils/testdata.json';

export class HomePage {

    constructor(page) {
        this.page = page;
        this.AppURL = ApplicationURL.ProductionURL;
        this.HomePageTitle = VerifyTitle.HomePageTitle;
    }

}
