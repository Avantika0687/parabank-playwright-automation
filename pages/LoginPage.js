const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;

        // Login Fields
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');

        // Buttons
        this.loginButton = page.locator('input[value="Log In"]');

        // Page Elements
        this.leftPanel = page.locator('#leftPanel');
    }

    async open() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginSuccessful(customer) {
        await expect(this.leftPanel).toContainText(
            `Welcome ${customer.firstName} ${customer.lastName}`
        );
    }

    async verifyLoginFailed(message) {
        await expect(this.page.locator('#rightPanel')).toContainText(message);
    }
}

module.exports = { LoginPage };