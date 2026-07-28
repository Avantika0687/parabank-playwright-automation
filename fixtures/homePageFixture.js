const base = require('@playwright/test');
const { baseUrl } = require('../testData/customerData');

exports.test = base.test.extend({

    homePage: async ({ page }, use) => {

        await page.goto(baseUrl);

        await use(page);

    }

});

exports.expect = base.expect;