const { test, expect } = require('@playwright/test');
const { customer, baseUrl, transferData, createUsername } = require('../testData/customerData');

test('Newly registered customer can login and access Account Services', async ({ page }) => {
  const testCustomer = { ...customer, username: createUsername() };
  const transferAmount = transferData.transactionAmount;

  await page.goto(baseUrl);

  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.getByRole('heading', { name: 'Signing up is easy!' })).toBeVisible();
  await page.locator('input[name="customer.firstName"]').fill(testCustomer.firstName);
  await page.locator('input[name="customer.lastName"]').fill(testCustomer.lastName);
  await page.locator('input[name="customer.address.street"]').fill(testCustomer.street);
  await page.locator('input[name="customer.address.city"]').fill(testCustomer.city);
  await page.locator('input[name="customer.address.state"]').fill(testCustomer.state);
  await page.locator('input[name="customer.address.zipCode"]').fill(testCustomer.zipCode);
  await page.locator('input[name="customer.phoneNumber"]').fill(testCustomer.phoneNumber);
  await page.locator('input[name="customer.ssn"]').fill(`${Date.now()}`.slice(-9));
  await page.locator('input[name="customer.username"]').fill(testCustomer.username);
  await page.locator('input[name="customer.password"]').fill(testCustomer.password);
  await page.locator('input[name="repeatedPassword"]').fill(testCustomer.password);

  await page.locator('input[value="Register"]').click();

  const rightPanel = page.locator('#rightPanel');

  await expect(rightPanel).toContainText('Your account was created successfully', {
    timeout: 15000,
  });

  await page.getByRole('link', { name: 'Accounts Overview' }).click();
  await expect(page.locator('#accountTable')).toBeVisible();

  const sourceAccount = (
    await page.locator('#accountTable tbody tr').nth(0).locator('td').nth(0).innerText()
  ).trim();

  await page.getByRole('link', { name: 'Open New Account' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Open New Account' })
  ).toBeVisible();

  await page.locator('#type').selectOption({ label: 'SAVINGS' });

  await expect(page.locator('#fromAccountId option').first()).toHaveText(/\d+/, {
    timeout: 15000,
  });

  await page.locator('input[value="Open New Account"]').click();

  await expect(rightPanel).toContainText('Account Opened!', {
    timeout: 15000,
  });

  const newAccountId = page.locator('#newAccountId');

  await expect(newAccountId).not.toHaveText('', {
    timeout: 15000,
  });

  const targetAccount = (await newAccountId.innerText()).trim();

  await page.getByRole('link', { name: 'Transfer Funds' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Transfer Funds' })
  ).toBeVisible();

  await page.locator('#amount').fill(transferAmount);
  await page.locator('#fromAccountId').selectOption(sourceAccount);
  await page.locator('#toAccountId').selectOption(targetAccount);
  await page.locator('input[value="Transfer"]').click();

  await expect(rightPanel).toContainText('Transfer Complete!', {
    timeout: 15000,
  });

  await expect(rightPanel).toContainText(`$${transferAmount}.00`);
  await expect(rightPanel).toContainText(sourceAccount);
  await expect(rightPanel).toContainText(targetAccount);

  await page.getByRole('link', { name: 'Find Transactions' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Find Transactions' })
  ).toBeVisible();

  await page.locator('#accountId').selectOption(sourceAccount);
  await page.locator('#amount').fill(transferAmount);
  await page.locator('#findByAmount').click();

  await expect(rightPanel).toContainText('Transaction Results', {
    timeout: 15000,
  });

  const transactionRow = page
    .locator('#transactionTable tbody tr')
    .filter({ hasText: `$${transferAmount}.00` })
    .first();

  await expect(transactionRow).toBeVisible();

  await transactionRow.getByRole('link').click();

  await expect(rightPanel).toContainText('Transaction Details', {
    timeout: 15000,
  });

  await expect(rightPanel).toContainText('Funds Transfer Sent');
  await expect(rightPanel).toContainText('Debit');
  await expect(rightPanel).toContainText(`$${transferAmount}.00`);
});