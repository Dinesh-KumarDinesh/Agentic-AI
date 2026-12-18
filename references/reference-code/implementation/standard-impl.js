import { expect } from '@playwright/test';
import { HomePage } from '../pages/home-page.js';
import { LoginPage } from '../pages/login-page.js';
import { CreatePage } from '../pages/create-page.js';

export class StandardImpl {

    constructor(page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.loginPage = new LoginPage(page);
        this.createPage = new CreatePage(page);
    }

    async LaunchURL() {
        await this.page.goto(this.homePage.AppURL);
        await expect(this.page).toHaveURL(this.homePage.AppURL);
        await expect(this.page).toHaveTitle(this.homePage.HomePageTitle);
    }

    async Login() {
        await this.page.getByRole('link', { name: this.loginPage.LoginButton, exact: true }).click();
        await expect(this.page).toHaveURL(this.loginPage.LoginURL);
    }

    async CreateAccount() {
        await this.page.getByRole('link', { name: this.createPage.CreateAccount }).click();
        await expect(this.page).toHaveURL(this.createPage.CreateAccountURL);
    }

    async CreateAccountRetirementPlan() {
        await this.page.getByRole('button', { name: this.createPage.RetirementPlan, exact: true }).click();
        await this.page.getByRole('link', { name: this.createPage.CreateAnAccount, exact: true }).click();
        await expect(this.page).toHaveTitle(this.createPage.CreateAnAccountTitle);
    }

}
