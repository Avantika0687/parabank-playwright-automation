const { Given } = require('@cucumber/cucumber');

const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');

const { customer, createUsername } = require('../testData/customers');

Given('a new customer is registered', async function () {
    const loginPage = new LoginPage(this.page);
    const registerPage = new RegisterPage(this.page);

    this.testCustomer = {
        ...customer,
        username: createUsername()
    };

    const ssn = `${Date.now()}`.slice(-9);

    await loginPage.open();
    await registerPage.open();
    await registerPage.verifyRegistrationPage();

    await registerPage.registerCustomer(
        this.testCustomer,
        this.testCustomer.username,
        ssn
    );

    await registerPage.verifyRegistrationSuccessful(
        this.testCustomer.username
    );

});