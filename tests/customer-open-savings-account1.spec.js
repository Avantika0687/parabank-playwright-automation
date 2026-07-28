const { test, expect } = require('@playwright/test');
const { customer, baseUrl, createUsername } = require('../testData/customerData');

test('Customer opens a new savings account and verifies it in overview', async ({ page }) => {
  const testCustomer = { ...customer, username: createUsername() };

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

  await expect(
    rightPanel.getByRole('heading', { name: 'Accounts Overview' })
  ).toBeVisible();

  await expect(page.locator('#accountTable')).toBeVisible();

  const existingAccountCount = await page.locator('#accountTable a').count();

  await page.getByRole('link', { name: 'Open New Account' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Open New Account' })
  ).toBeVisible();

  await page.locator('#type').selectOption({ label: 'SAVINGS' });

  const fromAccount = page.locator('#fromAccountId');

  await expect(fromAccount).toBeVisible({ timeout: 15000 });
  await expect(fromAccount.locator('option').first()).toHaveText(/\d+/, {
    timeout: 15000,
  });

  await page.locator('input[value="Open New Account"]').click();

  await expect(rightPanel).toContainText('Account Opened!', {
    timeout: 15000,
  });

  await expect(rightPanel).toContainText('Congratulations, your account is now open.');

  const newAccountId = page.locator('#newAccountId');

  await expect(newAccountId).toBeVisible({ timeout: 15000 });
  await expect(newAccountId).not.toHaveText('', { timeout: 15000 });

  const newAccountNumber = (await newAccountId.innerText()).trim();

  await page.getByRole('link', { name: 'Accounts Overview' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Accounts Overview' })
  ).toBeVisible();

  await expect(page.locator('#accountTable')).toBeVisible();

  await expect(page.locator('#accountTable')).toContainText(newAccountNumber);

  const updatedAccountCount = await page.locator('#accountTable a').count();

  expect(updatedAccountCount).toBeGreaterThan(existingAccountCount);
});