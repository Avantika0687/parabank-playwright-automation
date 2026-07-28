const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');

test('Registration prevents incomplete onboarding when mandatory details are missing', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');  
 
  await page.getByRole('link', { name: 'Register' }).click();
  await registerPage.verifyRegistrationPage();
  await registerPage.submitRegistration();

   const rightPanel = registerPage.rightPanel;
  await expect(rightPanel).toContainText('First name is required.');
  await expect(rightPanel).toContainText('Last name is required.');
  await expect(rightPanel).toContainText('Address is required.');
  await expect(rightPanel).toContainText('City is required.');
  await expect(rightPanel).toContainText('State is required.');
  await expect(rightPanel).toContainText('Zip Code is required.');
  await expect(rightPanel).toContainText('Social Security Number is required.');
  await expect(rightPanel).toContainText('Username is required.');
  await expect(rightPanel).toContainText('Password is required.');
  await expect(rightPanel).toContainText('Password confirmation is required.');
  
  // Confirm registration did not succeed
  await expect(rightPanel).not.toContainText('Your account was created successfully');
  await expect(page.getByRole('link', { name: 'Accounts Overview' })).not.toBeVisible();
});