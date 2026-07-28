
const { expect } = require('@playwright/test');

class RegisterPage {
    constructor(page) {
        this.page = page;

        // Registration Fields
        this.firstName = page.locator('input[name="customer.firstName"]');
        this.lastName = page.locator('input[name="customer.lastName"]');
        this.street = page.locator('input[name="customer.address.street"]');
        this.city = page.locator('input[name="customer.address.city"]');
        this.state = page.locator('input[name="customer.address.state"]');
        this.zipCode = page.locator('input[name="customer.address.zipCode"]');
        this.phoneNumber = page.locator('input[name="customer.phoneNumber"]');
        this.ssn = page.locator('input[name="customer.ssn"]');
        this.username = page.locator('input[name="customer.username"]');
        this.password = page.locator('input[name="customer.password"]');
        this.confirmPassword = page.locator('input[name="repeatedPassword"]');

        // Buttons
        this.registerButton = page.locator('input[value="Register"]');

        // Page Elements
        this.registrationHeading = page.getByRole('heading', {
            name: 'Signing up is easy!'
        });

        this.rightPanel = page.locator('#rightPanel');
    }

    async open() {
        await this.page.getByRole('link', { name: 'Register' }).click();
    }

    async verifyRegistrationPage() {
        await expect(this.registrationHeading).toBeVisible();
    }

    async registerCustomer(customer, username, ssn) {
        await this.firstName.fill(customer.firstName);
        await this.lastName.fill(customer.lastName);
        await this.street.fill(customer.street);
        await this.city.fill(customer.city);
        await this.state.fill(customer.state);
        await this.zipCode.fill(customer.zipCode);
        await this.phoneNumber.fill(customer.phoneNumber);
        await this.ssn.fill(ssn);
        await this.username.fill(username);
        await this.password.fill(customer.password);
        await this.confirmPassword.fill(customer.password);
        
        await this.registerButton.click();
    }

    async submitRegistration() {
        await this.registerButton.click();
    }

    async verifyRegistrationSuccessful(username) {
        await expect(this.rightPanel).toContainText(
            'Your account was created successfully',
            {
                timeout: 15000
            }
        );

        await expect(this.rightPanel).toContainText(`Welcome ${username}`);
    }

async verifyMandatoryFieldValidationMessages() {

   }

async verifyRegistrationNotSuccessful() {

   }
}

module.exports = { RegisterPage };

