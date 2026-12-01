// @ts-check

import { test, expect } from '@playwright/test';
import { BasePage } from '../../pages/BasePage';
import { RegisterPage } from '../../pages/RegisterPage';
import { ProductPage } from '../../pages/productPage';
import { HomePage } from '../../pages/HomePage';
import { ContactPage } from '../../pages/ContactPage';
import { CartPage } from '../../pages/CartPage';
import { CategoryPage } from '../../pages/CategoryPage';




test.describe('testing Home feature', () => {

    test('home page loads with key elements visible', async ({ page }) => {
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);

        await basePage.navigateToApp();
        await homePage.expectLoaded();
    });


    test('navigation categories are visible', async ({ page }) => {
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);

        await basePage.navigateToApp();
        await homePage.openCategoryMenu();
    });


    test('search functionality works correctly', async ({ page }) => {
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);

        await basePage.navigateToApp();
        await homePage.searchForItem('bolt');
        await homePage.clearSearch();
    });


    test('invalid search shows no results', async ({ page }) => {
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);

        await basePage.navigateToApp();
        await homePage.invalidSearch('XYZ');
    });


    test('hand tools category opens correctly', async ({ page }) => {
        const homePage = new HomePage(page);
        const categoryPage = new CategoryPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openHandToolsCategory();
        await categoryPage.expectHandToolsPageOpen();
    });

    test('power tools category opens correctly', async ({ page }) => {
        const homePage = new HomePage(page);
        const categoryPage = new CategoryPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openPowerToolsCategory();
        await categoryPage.expectPowerToolsPageOpen();
    });

    test('check filter functionality', async ({ page }) => {
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        const initialCount = await homePage.getProductCardsCount();
        await homePage.filterByHandTools();
        const filteredCount = await homePage.getProductCardsCount();
        expect(filteredCount).toBeGreaterThan(0);

        await homePage.filterByAZ();
        await homePage.filterByPriceLowToHigh();
    });

    test('add two products to the cart', async ({ page }) => {
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await cartPage.emptyCartIfNeeded();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addIncreaseQuantity();
    });

    test('submit a contact form', async ({ page }) => {
        const contactPage = new ContactPage(page);
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await contactPage.navigateToContact();
        await contactPage.SubmitContactForm();
        await contactPage.verifyContactsubmit();
    });

    test('add and empty cart items', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.addToCartButton.click();
        await basePage.navigateToApp();
        await homePage.openHandToolsCategory();
        await homePage.openFirstProduct();
        await productPage.addToCartButton.click();
        await basePage.navigateToApp();
        await homePage.searchForItem('bolt');
        await homePage.openFirstProduct();
        await productPage.addToCartButton.click();
        await cartPage.openCart();
        await cartPage.emptyCartIfNeeded();
    });
    test('compare two items', async ({ page }) => {
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const registerPage = new RegisterPage(page);
        const basePage = new BasePage(page);



        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await expect(productPage.compareButton).toBeVisible();
        await productPage.addToCompare();
        await expect(productPage.relatedProductsTitle).toBeVisible();
        await productPage.openFirstRelatedProduct();
        await expect(productPage.compareButton).toBeVisible();
        await productPage.addToCompare();
        await expect(productPage.compareTwoButton).toBeVisible();
        await productPage.compare();

    });
    test('add item to favorites', async ({ page }) => {
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.getProductName();
        await productPage.addToFavorites();
        await homePage.checkFavoritesSection();
        await productPage.expectFavoriteContainsProduct(await productPage.getProductName());


    })

})


test.describe('testing signIn feature', () => {
    test('register a user', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.registartion();
        await registerPage.signInAfterRegistration();
    });

    test('sign out from the account', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.signOut();
    });

    test('forgot password flow', async ({ page }) => {
        const registerPage = new RegisterPage(page);

        await registerPage.forgotPasswordFlow();
    });


});


test.describe('testing checkout and payments with registered profil', () => {
    test('register a user', async ({ page }) => { //website has authorization issues
        const registerPage = new RegisterPage(page);
        await registerPage.registartion();
        await registerPage.signInAfterRegistration();
    });


    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        const registerPage = new RegisterPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await registerPage.signInAfterRegistration();
    });

    test('checkout with bank transfer one product ', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.AlreadySignInUser();
        await cartPage.billingFill();
        await cartPage.payWithBankTransfer();

    });

    test('checkout with cash on delivery one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.AlreadySignInUser();
        await cartPage.billingFill();
        await cartPage.payWithCashOnDelivery();
    });

    test('checkout with credit card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.AlreadySignInUser();
        await cartPage.billingFill();
        await cartPage.payWithCreditCard();
    });

    test('checkout with buy now pay later one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.AlreadySignInUser();
        await cartPage.billingFill();
        await cartPage.payWithBuyNowPayLater();
    });

    test('checkout with gift card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);



        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.AlreadySignInUser();
        await cartPage.billingFill();
        await cartPage.payWithGiftCard();
    });


})


test.describe('testing checkout and payments without registered profil', () => {

    test('checkout with bank transfer one product ', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInUser();
        await cartPage.billingFill();
        await cartPage.payWithBankTransfer();

    });

    test('checkout with cash on delivery one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInUser();
        await cartPage.billingFill();
        await cartPage.payWithCashOnDelivery();
    });

    test('checkout with credit card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInUser();
        await cartPage.billingFill();
        await cartPage.payWithCreditCard();
    });

    test('checkout with buy now pay later one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInUser();
        await cartPage.billingFill();
        await cartPage.payWithBuyNowPayLater();
    });

    test('checkout with gift card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);



        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInUser();
        await cartPage.billingFill();
        await cartPage.payWithGiftCard();




    });


})


test.describe('testing checkout and payments As a GUEST', () => {

    test('checkout with bank transfer one product ', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInGuest();
        await cartPage.billingFill();
        await cartPage.payWithBankTransfer();

    });

    test('checkout with cash on delivery one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInGuest();
        await cartPage.billingFill();
        await cartPage.payWithCashOnDelivery();
    });

    test('checkout with credit card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInGuest();
        await cartPage.billingFill();
        await cartPage.payWithCreditCard();
    });

    test('checkout with buy now pay later one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);


        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInGuest();
        await cartPage.billingFill();
        await cartPage.payWithBuyNowPayLater();
    });

    test('checkout with gift card one product', async ({ page }) => {
        const cartPage = new CartPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const basePage = new BasePage(page);



        await basePage.navigateToApp();
        await homePage.openFirstProduct();
        await productPage.expectProductPageOpen();
        await productPage.addToCart();
        await cartPage.openCart();
        await cartPage.expectCartPageOpen();
        await cartPage.SignInGuest();
        await cartPage.billingFill();
        await cartPage.payWithGiftCard();




    });


})