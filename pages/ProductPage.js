const { BasePage } = require("./BasePage");
const { expect } = require('@playwright/test');



exports.ProductPage = class ProductPage extends BasePage {


    constructor(page) {
        super(page);

        this.productTitle = page.locator('[data-test="product-name"]');
        this.productPrice = page.locator('[data-test="unit-price"]');
        this.description = page.locator('[data-test="product-description"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.decreaseQuantityButton = page.locator('[data-test="decrease-quantity"]');
        this.increaseQuantityButton = page.locator('[data-test="increase-quantity"]');
        this.Quantity = page.locator('[data-test="quantity"]');
        this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
        this.compareButton = page.locator('[data-test="add-to-compare"]');
        this.specificationsTitle = page.locator('[data-test="specs-title"]');
        this.productSpecifications = page.locator('[data-test="product-specs"]');
        this.cartQuantity = page.locator('[data-test="cart-quantity"]');
        this.relatedProductsTitle = page.getByRole('heading', { name: 'Related products' });
        this.relatedProductLinks = page.locator('a.card[href^="/product/"]');
        this.compareTwoButton = page.locator('[data-test="compare-link"]');

    }


    async expectProductPageOpen() {

        await expect(this.productTitle).toBeVisible();
        await expect(this.productPrice).toBeVisible();
        await expect(this.description).toBeVisible();
        await expect(this.addToCartButton).toBeVisible();
        await expect(this.decreaseQuantityButton).toBeVisible();
        await expect(this.increaseQuantityButton).toBeVisible();
        await expect(this.addToFavoritesButton).toBeVisible();
        await expect(this.compareButton).toBeVisible();
        await expect(this.specificationsTitle).toBeVisible();
        await expect(this.productSpecifications).toBeVisible();
    }


    async addToCart() {
        await this.addToCartButton.click();
        await expect(this.cartQuantity).toHaveText('1');
    }


    async addIncreaseQuantity() {
        await this.decreaseQuantityButton.click();
        await expect(his.Quantity).toHaveText('2')
        await this.addToCartButton.click();
        await expect(this.cartQuantity).toHaveText('2');
    }

    async openFirstRelatedProduct() {
        await expect(this.relatedProductsTitle).toBeVisible();
        await expect(this.relatedProductLinks.first()).toBeVisible();
        await this.relatedProductLinks.first().click();
    }

    async addToCompare() {
        await expect(this.compareButton).toBeVisible();
        await this.compareButton.click();
    }

    async compare() {
        await this.compareTwoButton.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/comparison');
    }
    async addToFavorites() {
        await this.addToFavoritesButton.click();
    }
    async getProductName() {
        return (await this.productTitle.textContent())?.trim() || '';
    }
    async expectFavoriteContainsProduct(productName){
        await expect(this.productTitle.filter({ hasText: productName })).toHaveCount(1);
    }


}