const { test, expect } = require('@playwright/test');
const { customer, baseUrl, createUsername } = require('../testData/customerData');

test('Customer completes registration and lands on account overview', async ({ page }) => {
  const testCustomer = { ...customer, username: createUsername() };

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

  const usernameField = page.locator('input[name="customer.username"]');
  await usernameField.fill(testCustomer.username);
  await expect(usernameField).toHaveValue(testCustomer.username);

  await page.locator('input[name="customer.password"]').fill(testCustomer.password);
  await page.locator('input[name="repeatedPassword"]').fill(testCustomer.password);

  await page.locator('input[value="Register"]').click();

  const rightPanel = page.locator('#rightPanel');

  await expect(rightPanel).toContainText('Your account was created successfully', {
    timeout: 15000,
  });

  await expect(rightPanel).toContainText(`Welcome ${testCustomer.username}`);

  await page.getByRole('link', { name: 'Accounts Overview' }).click();

  await expect(
    rightPanel.getByRole('heading', { name: 'Accounts Overview' })
  ).toBeVisible();

  await expect(page.locator('#accountTable')).toBeVisible();
});