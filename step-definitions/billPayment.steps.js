const { Given, When, Then } = require('@cucumber/cucumber');

const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { BillPayPage } = require('../pages/BillPayPage');
const { billPaymentData } = require('../testData/payments');

Given('the customer has an account', async function () {

    const accountsOverviewPage = new AccountsOverviewPage(this.page);

    await accountsOverviewPage.open();

    await accountsOverviewPage.verifyAccountsOverviewPage();

    this.sourceAccount =
        await accountsOverviewPage.getFirstAccountNumber();

});
When('the customer pays a bill', async function () {

    const billPayPage = new BillPayPage(this.page);

    await billPayPage.open();

    await billPayPage.payBill({
        payeeName: billPaymentData.payeeName,
        street: billPaymentData.street,
        city: billPaymentData.city,
        state: billPaymentData.state,
        zipCode: billPaymentData.zipCode,
        phoneNumber: billPaymentData.phoneNumber,
        accountNumber: billPaymentData.accountNumber,
        amount: billPaymentData.amount,
        fromAccountId: this.sourceAccount
    });

});
Then('the bill payment should be completed successfully', async function () {

    const billPayPage = new BillPayPage(this.page);

    await billPayPage.expectPaymentSuccess();

});