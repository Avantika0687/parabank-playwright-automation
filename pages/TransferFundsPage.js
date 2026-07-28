const { expect } = require('@playwright/test');

class TransferFundsPage {

    constructor(page) {
        this.page = page;

        this.transferFundsLink = page.getByRole('link', {
            name: 'Transfer Funds'
        });

        this.heading = page.getByRole('heading', {
            name: 'Transfer Funds'
        });

        this.amount = page.locator('#amount');
        this.fromAccount = page.locator('#fromAccountId');
        this.toAccount = page.locator('#toAccountId');
        this.transferButton = page.getByRole('button', {
            name: 'Transfer'
        });

        this.rightPanel = page.locator('#rightPanel');
    }
    async open() {

    await this.transferFundsLink.click();

    await expect(this.heading).toBeVisible();

}
async transferFunds(amount, fromAccount, toAccount) {

    await this.amount.fill(String(amount));

    await this.fromAccount.selectOption(fromAccount);

    await this.toAccount.selectOption(toAccount);

    await this.transferButton.click();

}
async verifyTransferSuccessful(amount, fromAccount, toAccount) {

    await expect(this.rightPanel).toContainText('Transfer Complete!');

    await expect(this.rightPanel).toContainText(`$${amount}.00`);

    await expect(this.rightPanel).toContainText(fromAccount);

    await expect(this.rightPanel).toContainText(toAccount);

}

}

module.exports = { TransferFundsPage };