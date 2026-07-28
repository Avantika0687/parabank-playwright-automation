
const { test, expect } = require('../fixtures/homePageFixture');

test('Home Page Fixture Demo', async ({ homePage }) => {

    await expect(homePage).toHaveTitle(/ParaBank/);

});