const { expect } = require('@playwright/test');

class AccountsOverviewPage {
    constructor(page) {
        this.page = page;

        this.accountsOverviewLink = page.getByRole('link', {
            name: 'Accounts Overview'
        });

        this.accountsOverviewHeading = page.getByRole('heading', {
            name: 'Accounts Overview'
        });

        this.accountTable = page.locator('#accountTable');
        this.accountRows = page.locator('#accountTable tbody tr');
    }

    async open() {
        await this.accountsOverviewLink.click();
    }

    async verifyAccountsOverviewPage() {
        await expect(this.accountsOverviewHeading).toBeVisible();
        await expect(this.accountTable).toBeVisible();
    }

    async getFirstAccountNumber() {
        return (
            await this.accountRows
                .first()
                .locator('td')
                .first()
                .innerText()
        ).trim();
    }

async getBalance(accountNumber) {

    const row = this.accountRows.filter({
        hasText: accountNumber
    });

    return (
        await row
            .locator('td')
            .nth(1)
            .innerText()
    ).trim();

}
}
module.exports = { AccountsOverviewPage };