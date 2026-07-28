const { setWorldConstructor, World } = require('@cucumber/cucumber');

class CustomWorld extends World {

    constructor(options) {
        super(options);

        // Playwright Objects
        this.browser = null;
        this.context = null;
        this.page = null;

        // Test Data
        this.testCustomer = null;

        // Account Details
        this.firstAccountNumber = null;
        this.secondAccountNumber = null;
        this.newAccountNumber = null;

        // Balance Details
        this.sourceBalanceBefore = null;
        this.targetBalanceBefore = null;

        // Generic Storage
        this.data = {};
    }

}

setWorldConstructor(CustomWorld);