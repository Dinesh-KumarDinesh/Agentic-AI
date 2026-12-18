import { test } from '@playwright/test';
import { StandardImpl } from '../implementation/standard-impl.js';

test.describe('Standard Insurance', () => {

    test.beforeEach(async ({ page }) => {
        const standard = new StandardImpl(page);
        await standard.LaunchURL();
    });

    test('Login', async ({ page }) => {
        const standard = new StandardImpl(page);
        await standard.Login();
    });

    test('CreateAccount', async ({ page }) => {
        const standard = new StandardImpl(page);
        await standard.Login();
        await standard.CreateAccount();
    });

    test('CreateAnAccount', async ({ page }) => {
        const standard = new StandardImpl(page);
        await standard.Login();
        await standard.CreateAccount();
        await standard.CreateAccountRetirementPlan();
    });

});
