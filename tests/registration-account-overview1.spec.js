const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { customer, createUsername } = require('../testData/customerData');
const { LoginPage } = require('../pages/LoginPage');

test('Customer completes registration and lands on account overview', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);

  const testCustomer = { ...customer, username: createUsername() };

  await loginPage.open();
  await registerPage.open();

  await registerPage.verifyRegistrationPage();
  await registerPage.registerCustomer(testCustomer, testCustomer.username, `${Date.now()}`.slice(-9));

  await expect(registerPage.rightPanel).toContainText('Your account was created successfully', {
    timeout: 15000,
  });
  await expect(registerPage.rightPanel).toContainText(`Welcome ${testCustomer.username}`);

  await accountsOverviewPage.open();
  await expect(accountsOverviewPage.accountsOverviewHeading).toBeVisible();
  await expect(accountsOverviewPage.accountTable).toBeVisible();
});