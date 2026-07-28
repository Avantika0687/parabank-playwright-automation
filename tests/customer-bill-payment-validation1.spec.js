const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { BillPayPage } = require('../pages/BillPayPage');
const { customer, baseUrl, billPaymentData, createUsername } = require('../testData/customerData');
const { LoginPage } = require('../pages/LoginPage');

test('Customer pays a bill and validates payment confirmation', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);
  const billPayPage = new BillPayPage(page);
  const loginPage = new LoginPage(page);
  const testCustomer = { ...customer, username: createUsername() };

  await loginPage.open();
  await registerPage.open();
  await registerPage.verifyRegistrationPage();
  await registerPage.registerCustomer(testCustomer, testCustomer.username, `${Date.now()}`.slice(-9));

  await expect(registerPage.rightPanel).toContainText('Your account was created successfully', {
    timeout: 15000,
  });

  await accountsOverviewPage.open();
  await expect(accountsOverviewPage.accountTable).toBeVisible();

  const sourceAccount = (
    await page.locator('#accountTable tbody tr').nth(0).locator('td').nth(0).innerText()
  ).trim();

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
    fromAccountId: sourceAccount,
  });

  await billPayPage.expectPaymentSuccess();
});