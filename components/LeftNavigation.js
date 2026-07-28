class LeftNavigation {

    constructor(page){

        this.page = page;
        this.accountsOverview = page.getByRole('link', { name: 'Accounts Overview' });
         //this.accountsOverviewHeading = page.getByRole('heading', { name: 'Accounts Overview' });
    }

}

module.exports = { LeftNavigation };