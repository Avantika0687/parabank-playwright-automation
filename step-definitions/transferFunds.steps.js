const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { OpenAccountPage } = require('../pages/OpenAccountPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { TransferFundsPage } = require('../pages/TransferFundsPage');

const { customer, createUsername } = require('../testData/customers');
const { transferData } = require('../testData/payments');


function parseMoney(value) {
    return Number(value.replace('$', '').replace(',', '').trim());
}

Given('the customer has two bank accounts', async function () {

    const accountsOverviewPage = new AccountsOverviewPage(this.page);
    const openAccountPage = new OpenAccountPage(this.page);

    await accountsOverviewPage.open();
    await accountsOverviewPage.verifyAccountsOverviewPage();

    this.firstAccountNumber =
        await accountsOverviewPage.getFirstAccountNumber();

    await openAccountPage.open();

    await openAccountPage.openSavingsAccount();

    this.secondAccountNumber =
        await openAccountPage.verifyAccountCreated();
        await accountsOverviewPage.open();

    this.sourceBalanceBefore =
    await accountsOverviewPage.getBalance(this.firstAccountNumber);

    this.targetBalanceBefore =
    await accountsOverviewPage.getBalance(this.secondAccountNumber);

});
When('the customer transfers funds between the accounts', async function () {

    const transferFundsPage = new TransferFundsPage(this.page);

    await transferFundsPage.open();

    await transferFundsPage.transferFunds(
        transferData.amount,
        this.firstAccountNumber,
        this.secondAccountNumber
    );

});
Then('the transfer should be completed successfully', async function () {

    const transferFundsPage = new TransferFundsPage(this.page);

    await transferFundsPage.verifyTransferSuccessful(
        transferData.amount,
        this.firstAccountNumber,
        this.secondAccountNumber
    );

});
Then('the account balances should be updated correctly', async function () {

    const accountsOverviewPage = new AccountsOverviewPage(this.page);

    await accountsOverviewPage.open();

    const sourceBalanceAfter = parseMoney(
        await accountsOverviewPage.getBalance(this.firstAccountNumber)
    );

    const targetBalanceAfter = parseMoney(
        await accountsOverviewPage.getBalance(this.secondAccountNumber)
    );

    expect(sourceBalanceAfter).toBe(
        parseMoney(this.sourceBalanceBefore) - transferData.amount
    );

    expect(targetBalanceAfter).toBe(
        parseMoney(this.targetBalanceBefore) + transferData.amount
    );

});