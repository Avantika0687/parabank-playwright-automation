const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { customer, createUsername } = require('../testData/customerData');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test('Customer login displays correct account servicing navigation', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const testCustomer = { ...customer, username: createUsername() };

  await loginPage.open();

  await registerPage.open();
  await registerPage.verifyRegistrationPage();
  await registerPage.registerCustomer(testCustomer, testCustomer.username, `${Date.now()}`.slice(-9));

  await expect(registerPage.rightPanel).toContainText('Your account was created successfully', {
    timeout: 15000,
  });

  await dashboardPage.logout();
  await loginPage.login(testCustomer.username, testCustomer.password);

  await expect(dashboardPage.leftPanel).toContainText(`Welcome ${testCustomer.firstName} ${testCustomer.lastName}`);

  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Open New Account' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Accounts Overview' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Transfer Funds' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Bill Pay' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Find Transactions' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Update Contact Info' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Request Loan' })).toBeVisible();
  await expect(dashboardPage.leftPanel.getByRole('link', { name: 'Log Out' })).toBeVisible();

  await dashboardPage.openAccountsOverview();
  await expect(accountsOverviewPage.accountsOverviewHeading).toBeVisible();
  await expect(accountsOverviewPage.accountTable).toBeVisible();
});