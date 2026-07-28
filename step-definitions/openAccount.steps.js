const { expect } = require('@playwright/test');
const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { customer, createUsername } = require('../testData/customers');
const {OpenAccountPage}= require('../pages/OpenAccountPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { common} = require('../step-definitions/common.steps');


When('the customer opens a new savings account', async function () {

    const openAccountPage = new OpenAccountPage(this.page);

    await openAccountPage.open();

    await openAccountPage.openSavingsAccount();

    this.newAccountNumber = await openAccountPage.verifyAccountCreated();

});
Then('the new savings account should be created successfully', async function () {
    // Already verified in verifyAccountCreated()
});

Then('the new account should be displayed in Accounts Overview', async function () {

    const accountsOverviewPage = new AccountsOverviewPage(this.page);

    await accountsOverviewPage.open();

    await accountsOverviewPage.verifyAccountsOverviewPage();

    await expect(accountsOverviewPage.accountTable)
        .toContainText(this.newAccountNumber);

});

