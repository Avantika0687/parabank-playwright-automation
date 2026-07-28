const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.page = page;

        // Left Panel
        this.leftPanel = page.locator('#leftPanel');

        // Navigation Links
        this.openNewAccountLink = this.leftPanel.getByRole('link', {
            name: 'Open New Account'
        });

        this.accountsOverviewLink = this.leftPanel.getByRole('link', {
            name: 'Accounts Overview'
        });

        this.transferFundsLink = this.leftPanel.getByRole('link', {
            name: 'Transfer Funds'
        });

        this.billPayLink = this.leftPanel.getByRole('link', {
            name: 'Bill Pay'
        });

        this.findTransactionsLink = this.leftPanel.getByRole('link', {
            name: 'Find Transactions'
        });

        this.updateContactInfoLink = this.leftPanel.getByRole('link', {
            name: 'Update Contact Info'
        });

        this.requestLoanLink = this.leftPanel.getByRole('link', {
            name: 'Request Loan'
        });

        this.logoutLink = this.leftPanel.getByRole('link', {
            name: 'Log Out'
        });

        this.registerLink = page.getByRole('link', {
            name: 'Register'
        });
    }

    async logout() {
        await this.logoutLink.click();
    }

    async openRegisterPage() {
        await this.registerLink.click();
    }

    async openAccountsOverview() {
        await this.accountsOverviewLink.click();
    }

    async openBillPay() {
        await this.billPayLink.click();
    }

    async verifyDashboardDisplayed(firstName, lastName) {
        await expect(this.leftPanel).toContainText(
            `Welcome ${firstName} ${lastName}`
        );
    }

    async verifyAccountServicingNavigation() {
        await expect(this.openNewAccountLink).toBeVisible();
        await expect(this.accountsOverviewLink).toBeVisible();
        await expect(this.transferFundsLink).toBeVisible();
        await expect(this.billPayLink).toBeVisible();
        await expect(this.findTransactionsLink).toBeVisible();
        await expect(this.updateContactInfoLink).toBeVisible();
        await expect(this.requestLoanLink).toBeVisible();
        await expect(this.logoutLink).toBeVisible();
    }
}

module.exports = { DashboardPage };