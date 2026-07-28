const { expect } = require('@playwright/test');

class OpenAccountPage {

    constructor(page) {
        this.page = page;

        this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });

        this.heading = page.getByRole('heading', {
            name: 'Open New Account'
        });

        this.accountType = page.locator('#type');
        this.fromAccount = page.locator('#fromAccountId');
        this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });

        this.rightPanel = page.locator('#rightPanel');
        this.newAccountId = page.locator('#newAccountId');
    }


     async open() {
    await this.openNewAccountLink.click();
    await expect(this.heading).toBeVisible();
}

     async openSavingsAccount() {

    await this.accountType.selectOption({ label: 'SAVINGS' });

    await expect(this.fromAccount).toBeVisible();

    await expect(
        this.fromAccount.locator('option').first()
    ).toHaveText(/\d+/);

    await this.openAccountButton.click();
}

async verifyAccountCreated() {

    await expect(this.rightPanel).toContainText('Account Opened!');

    await expect(this.rightPanel).toContainText(
        'Congratulations, your account is now open.'
    );

    await expect(this.newAccountId).toBeVisible();
    await expect(this.newAccountId).not.toHaveText('');

    return (await this.newAccountId.innerText()).trim();
}
}
module.exports = { OpenAccountPage };