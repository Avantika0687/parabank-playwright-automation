
const { chromium } = require('playwright');
const {
    Before,
    After,
    setDefaultTimeout
} = require('@cucumber/cucumber');

setDefaultTimeout(30000);

Before (async function () {
    
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    

});
Before('@registration', async function () {
    console.log('Registration hook executed');
});


After(async function () {
    await this.browser.close();
});
