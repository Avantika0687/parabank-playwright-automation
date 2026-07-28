const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { AccountsOverviewPage } = require('../pages/AccountsOverviewPage');
const { customer, createUsername } = require('../testData/customers');

Given('the user is on the registration page', async function () {

    const loginPage = new LoginPage(this.page);
    const registerPage = new RegisterPage(this.page);

    await loginPage.open();
    await registerPage.open();
    await registerPage.verifyRegistrationPage();

});

When(
    'the user registers with {string} and {string}',
    async function (firstName, lastName) {

        this.testCustomer = {
            ...customer,
            firstName: firstName,
            lastName: lastName,
            username: createUsername()
        };

        const registerPage = new RegisterPage(this.page);

        const ssn = Date.now().toString().slice(-9);

        await registerPage.registerCustomer(
            this.testCustomer,
            this.testCustomer.username,
            ssn
        );

    }
);

When(
    'the user enters customer details',
    async function (dataTable) {

        const customerData = dataTable.rowsHash();

        this.testCustomer = {
            ...customer,
            firstName: customerData['First Name'],
            lastName: customerData['Last Name'],
            street: customerData['Street'],
            city: customerData['City'],
            state: customerData['State'],
            zipCode: customerData['Zip Code'],
            phoneNumber: customerData['Phone'],
            password: customerData['Password'],
            username: createUsername()
        };

        const registerPage = new RegisterPage(this.page);

        const ssn = Date.now().toString().slice(-9);

        await registerPage.registerCustomer(
            this.testCustomer,
            this.testCustomer.username,
            ssn
        );

    }
);

When(
    'the user submits the registration form without entering mandatory details',
    async function () {

        const registerPage = new RegisterPage(this.page);

        await registerPage.submitRegistration();

    }
);

Then(
    'the registration should be successful',
    async function () {

        const registerPage = new RegisterPage(this.page);

        await registerPage.verifyRegistrationSuccessful(
            this.testCustomer.username
        );

    }
);

Then(
    'the user should see the Accounts Overview page',
    async function () {

        const accountsOverviewPage = new AccountsOverviewPage(this.page);

        await accountsOverviewPage.open();

        await accountsOverviewPage.verifyAccountsOverviewPage();

    }
);

Then(
    'all mandatory field validation messages should be displayed',
    async function () {

        const registerPage = new RegisterPage(this.page);

        await registerPage.verifyMandatoryFieldValidationMessages();

    }
);

Then(
    'the registration should not be successful',
    async function () {

        const registerPage = new RegisterPage(this.page);

        await registerPage.verifyRegistrationNotSuccessful();

    }
);