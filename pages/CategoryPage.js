const { BasePage } = require("./BasePage");
const { expect } = require('@playwright/test');


exports.CategoryPage = class CategoryPage extends BasePage {

  /**
 * @param {import('@playwright/test').Page} page
 */

  constructor(page) {

    super(page);

    //this.categoryButton = page.locator('//button[@class="nav-link dropdown-toggle btn-link-style"]');
    this.categoryButton = page.locator('[data-test="nav-categories"]');
    
    //check  title expected result
    this.CategoryHandToolsTitle = page.getByRole('heading', { name: 'Category: Hand Tools' });
    this.CategoryPowerToolsTitle = page.getByRole('heading', { name: 'Category: Power Tools' });
    this.CategoryOtherTitle = page.getByRole('heading', { name: 'Category: Other' });
    this.CategoryspecialToolsTitle = page.getByRole('heading', { name: 'Category: Special Tools' });
    this.CategoryRentalsTitle = page.getByRole('heading', { name: 'Rentals' });

    //select category button
    this.CategoryHandToolsButton = page.locator('[data-test="nav-hand-tools"]');
    this.CategoryPowerToolsButton= page.locator('[data-test="nav-power-tools"]');   
    this.CategoryOtherButton = page.locator('[data-test="nav-other"]');    
    this.CategoryspecialToolsButton = page.locator('[data-test="nav-special-tools"]');   
    this.CategoryRentalsButton = page.locator('[data-test="nav-rentals"]');   
  


  }



  async expectHandToolsPageOpen() {
    await this.categoryButton.click();
    await this.CategoryHandToolsButton.click()
    await expect(this.page).toHaveURL("https://practicesoftwaretesting.com/category/hand-tools");
    await expect(this.CategoryHandToolsTitle).toHaveText('Category: Hand Tools');
  }

  async expectPowerToolsPageOpen() {
    await this.categoryButton.click();
    await this.CategoryPowerToolsButton.click();
    await expect(this.page).toHaveURL("https://practicesoftwaretesting.com/category/power-tools");
    await expect(this.CategoryPowerToolsTitle).toHaveText('Category: Power Tools');
  }

  async expectOtherToolsPageOpen() {
    await this.categoryButton.click();
    await this.CategoryOtherButton.click();
    await expect(this.page).toHaveURL("https://practicesoftwaretesting.com/category/other");
    await expect(this.CategoryOtherTitle).toHaveText('Category: Other');
  }

  async expectspecialToolsPageOpen() {
    await this.categoryButton.click();
    await this.CategoryspecialToolsButton.click();
    await expect(this.page).toHaveURL("https://practicesoftwaretesting.com/category/special-tools");
    await expect(this.CategoryspecialToolsTitle).toHaveText('Category: Special Tools');
  }

  async expectRentalsToolsPageOpen() {
    await this.categoryButton.click();
    await this.CategoryRentalsButton.click();
    await expect(this.page).toHaveURL("https://practicesoftwaretesting.com/rentals");
    await expect(this.CategoryRentalsTitle).toHaveText('Rentals');
  }



}