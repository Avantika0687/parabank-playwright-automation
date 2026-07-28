const { test, expect } = require('@playwright/test');
const { customer, baseUrl, transferData, createUsername } = require('../testData/customerData');

function parseMoney(value) {
  return Number(value.replace('$', '').replace(',', '').trim());
}

test('Customer transfers funds between two accounts and validates balance movement', async ({ page }) => {
  const testCustomer = { ...customer, username: createUsername() };
  const transferAmount = transferData.amount;

  await page.goto(baseUrl);

  await page.getByRole('link', { name: 'Register' }).click();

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

  const firstAccountNumber = (await page.locator('#accountTable tbody tr').nth(0).locator('td').nth(0).innerText()).trim();

  await page.getByRole('link', { name: 'Open New Account' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Open New Account' })
  ).toBeVisible();

  await page.locator('#type').selectOption({ label: 'SAVINGS' });

  const fromAccountDropdown = page.locator('#fromAccountId');
  await expect(fromAccountDropdown.locator('option').first()).toHaveText(/\d+/, {
    timeout: 15000,
  });

  await page.locator('input[value="Open New Account"]').click();

  await expect(rightPanel).toContainText('Account Opened!', {
    timeout: 15000,
  });

  const newAccountId = page.locator('#newAccountId');
  await expect(newAccountId).not.toHaveText('', { timeout: 15000 });

  const secondAccountNumber = (await newAccountId.innerText()).trim();

  await page.getByRole('link', { name: 'Accounts Overview' }).click();
  await expect(page.locator('#accountTable')).toBeVisible();

  const sourceRow = page.locator('#accountTable tbody tr').filter({
    hasText: firstAccountNumber,
  });

  const targetRow = page.locator('#accountTable tbody tr').filter({
    hasText: secondAccountNumber,
  });

  const sourceBalanceBefore = parseMoney(await sourceRow.locator('td').nth(1).innerText());
  const targetBalanceBefore = parseMoney(await targetRow.locator('td').nth(1).innerText());

  await page.getByRole('link', { name: 'Transfer Funds' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Transfer Funds' })
  ).toBeVisible();

  await page.locator('#amount').fill(String(transferAmount));
  await page.locator('#fromAccountId').selectOption(firstAccountNumber);
  await page.locator('#toAccountId').selectOption(secondAccountNumber);

  await page.locator('input[value="Transfer"]').click();

  await expect(rightPanel).toContainText('Transfer Complete!', {
    timeout: 15000,
  });

  await expect(rightPanel).toContainText(`$${transferAmount}.00`);
  await expect(rightPanel).toContainText(firstAccountNumber);
  await expect(rightPanel).toContainText(secondAccountNumber);

  await page.getByRole('link', { name: 'Accounts Overview' }).click();
  await expect(page.locator('#accountTable')).toBeVisible();

  const sourceBalanceAfter = parseMoney(await sourceRow.locator('td').nth(1).innerText());
  const targetBalanceAfter = parseMoney(await targetRow.locator('td').nth(1).innerText());

  expect(sourceBalanceAfter).toBe(sourceBalanceBefore - transferAmount);
  expect(targetBalanceAfter).toBe(targetBalanceBefore + transferAmount);
});