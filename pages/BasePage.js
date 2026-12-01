// @ts-check
exports.BasePage = class BasePage{

    /**
   * @param {import('@playwright/test').Page} page
   */


    constructor(page){

        this.page = page;
    }

    async navigateToApp() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    };

    async CloseNavigator() {
        await this.page.close();
    };




}