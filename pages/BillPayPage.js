const { expect } = require('@playwright/test');

class BillPayPage {
  constructor(page) {
    this.page = page;
    this.paymentHeading = page.getByRole('heading', { name: 'Bill Payment Service' });
    this.rightPanel = page.locator('#rightPanel');
    this.payeeName = page.locator('input[name="payee.name"]');
    this.payeeStreet = page.locator('input[name="payee.address.street"]');
    this.payeeCity = page.locator('input[name="payee.address.city"]');
    this.payeeState = page.locator('input[name="payee.address.state"]');
    this.payeeZipCode = page.locator('input[name="payee.address.zipCode"]');
    this.payeePhone = page.locator('input[name="payee.phoneNumber"]');
    this.payeeAccountNumber = page.locator('input[name="payee.accountNumber"]');
    this.verifyAccount = page.locator('input[name="verifyAccount"]');
    this.amount = page.locator('input[name="amount"]');
    this.fromAccount = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[value="Send Payment"]');
  }

  async open() {
    await this.page.getByRole('link', { name: 'Bill Pay' }).click();
    await expect(this.paymentHeading).toBeVisible();
  }

  async payBill({
    payeeName,
    street,
    city,
    state,
    zipCode,
    phoneNumber,
    accountNumber,
    amount,
    fromAccountId,
  }) {
    await this.payeeName.fill(payeeName);
    await this.payeeStreet.fill(street);
    await this.payeeCity.fill(city);
    await this.payeeState.fill(state);
    await this.payeeZipCode.fill(zipCode);
    await this.payeePhone.fill(phoneNumber);
    await this.payeeAccountNumber.fill(accountNumber);
    await this.verifyAccount.fill(accountNumber);
    await this.amount.fill(String(amount));
    await this.fromAccount.selectOption(fromAccountId);
    await this.sendPaymentButton.click();
  }

  async expectPaymentSuccess() {
    await expect(this.rightPanel).toContainText('Bill Payment Complete', {
      timeout: 15000,
    });
    await expect(this.rightPanel).toContainText('Bill Payment to');
    await expect(this.rightPanel).toContainText('was successful');
  }
}

module.exports = { BillPayPage };
