const { testUser, paymentDetails, GuestUser } = require("../data/testData");
const { BasePage } = require("./BasePage");
const { expect } = require('@playwright/test');

exports.CartPage = class CartPage extends BasePage {

    /**
     * @param {import('@playwright/test').Page} page
     */

    constructor(page) {
        super(page);

        //webelements

        this.items = page.locator('//th[@scope="col" and text()="Item"]');
        this.Quantity = page.locator('//th[@scope="col" and text()="Quantity"]');
        this.Price = page.locator('//th[@scope="col" and text()="Price"]');
        this.TotalPrice = page.locator('//th[@scope="col" and text()="Total"]');
        this.cartRows = page.locator('tbody tr');
        this.productName = page.locator('//span[@class="product-title"]');
        this.productQuantity = page.locator('[data-test="product-quantity"]');
        this.deleteButton = page.locator('//a[@class="btn btn-danger"]');
        this.continueShopping = page.locator('[data-test="continue-shopping"]');
        this.proceedCheckout = page.locator('[data-test="proceed-1"]');
        this.signInButton = page.locator('//a[@class="nav-link active"]');
        this.loginTitle = page.getByRole('heading', name = 'Login');
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.logInButton = page.locator('[data-test="login-submit"]');
        this.continueasGuest = page.locator('//a[@class="nav-link""]')
        this.continueasGuestTitle = page.getByRole('heading', name = 'Continue as Guest');
        this.guestEmail = page.locator('[data-test="guest-email"]');
        this.guestFirstname = page.locator('[data-test="guest-first-name"]');
        this.guestlastname = page.locator('[data-test="guest-last-name"]');
        this.guestSubmitButton = page.locator('[data-test="guest-submit"]');
        //this.guestsuccessmessage = page.locator('//p[@class="ng-star-inserted"]');
        this.proceedCheckoutGuest = page.locator('[data-test="proceed-2-guest"]');
        this.proceedCheckoutalreadysignedIn = page.locator('[data-test="proceed-2"]');
        

        this.billingTitle = page.getByRole('heading', name = 'Billing Address');
        this.country = page.locator('[data-test="country"]');
        this.postalCode = page.locator('[data-test="postal_code"]');
        this.houseNumber = page.locator('[data-test="house_number"]');
        this.street = page.locator('[data-test="street"]');
        this.city = page.locator('[data-test="city"]');
        this.state = page.locator('[data-test="state"]');
        this.proceedpayment = page.locator('//button[@class="btn btn-success"]');


        this.PaymentTitle = page.getByRole('heading', name = 'Payment');
        this.paymentMethod = page.locator('[data-test="payment-method"]');  //selectoption
        this.confimButton = page.locator('[data-test="finish"]');
        this.confirmMessage = page.locator('[data-test="payment-success-message"]'); // message: Payment was successful
        this.orderconfirmationButton = page.locator('[data-test="finish"]');
        this.orderconfirmationmessage = page.locator('//div[@id="order-confirmation"]');


        // paymentMode: Bank tranfer 
        this.BankTrasfertBankName = page.getByPlaceholder("Bank Name");
        this.BankTrasfertAccountName = page.getByPlaceholder("Account Name");
        this.BankTrasfertAccountNumber = page.getByPlaceholder("Account Number");

        // paymentMode: Credit Card 
        this.CreditCardNumber = page.getByPlaceholder("Credit Card Number");
        this.CreditCardExpirationDate = page.getByPlaceholder("Expiration Date");
        this.CreditCardCVV = page.getByPlaceholder("CVV");
        this.CreditCardHolderName = page.getByPlaceholder("Card Holder Name");

        // paymentMode: buy now pay later
        this.monthlyinstallments = page.locator('[data-test="monthly_installments"]');      //selectoption

        // paymentMode: Gift card
        this.GiftCardNumber = page.getByPlaceholder("Gift Card Number");
        this.GiftCardValidationCode = page.getByPlaceholder("Validation Code");


    }
    //methods
    async openCart() {
        await this.page.goto('https://practicesoftwaretesting.com/checkout');
    }


    async expectCartPageOpen() {
        await this.proceedCheckout.click();

    }


    async expectCartItemsCount(count) {
        await expect(this.cartRows).toHaveCount(count);
    }

    async expectCartContainsProduct(productName) {
        await expect(this.productName).toHaveText(productName);
    }
    async expectCartIsEmpty() {
        await expect(this.cartRows).toHaveCount(0);
    }

    async deleteItemFromCart() {
        await this.deleteButton.click();

    }
    async verifyTotalPrice(expectedPrice) {
        await expect(this.TotalPrice).toHaveText(expectedPrice);
        await this.proceedCheckout.click();

    }
    async AlreadySignInUser() {

        await this.proceedCheckout.click();
        await expect(this.page.getByText(`Hello ${firstName} ${lastName}, you are already logged in. You can proceed to checkout.`)).toBeVisible();
        await this.proceedCheckoutalreadysignedIn.click();
    }
    async SignInUser() {

        await this.signInButton.click();
        await expect(this.loginTitle).toHaveText('Login');
        await this.emailInput.fill(testUser.email);
        await this.passwordInput.fill(testUser.password);
        await this.logInButton.click();
    }
    async SignInGuest() {
        await this.continueasGuest.click();
        await expect(this.continueasGuestTitle).toContainText('Continue as Guest');
        await this.guestEmail.fill(GuestUser.G_email)
        await this.guestFirstname.fill(GuestUser.G_firstName)
        await this.guestlastname.fill(GuestUser.G_lastName);
        await this.guestSubmitButton.click();
        await expect(this.page.getByText(`Continuing as guest: ${guestFirstname} ${guestlastname} (${guestEmail})`)).toBeVisible();
        await this.proceedCheckoutGuest.click();
    }


    async continueShopping() {
        await this.continueShopping.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/');
    }

    async billingFill() {
        await expect(this.billingTitle).toBeVisible();
        await this.country.fill(testUser.country);
        await this.postalCode.fill(testUser.postalCode);
        await this.houseNumber.fill(testUser.houseNumber);
        await this.street.fill(testUser.street);
        await this.city.fill(testUser.city);
        await this.state.fill(testUser.state);
        await this.proceedpayment.click();
    }


    async payWithBankTransfer() {
        await expect(this.PaymentTitle).toBeVisible;
        await this.paymentMethod.selectOption('Bank Transfer');
        await this.BankTrasfertBankName.fill(paymentDetails.bankName);
        await this.BankTrasfertAccountName.fill(paymentDetails.accountName);
        await this.BankTrasfertAccountNumber.fill(paymentDetails.accountNumber);
        await this.confimButton.click();
        await expect(this.confirmMessage).toContainText('Payment was successful');
        await this.orderconfirmationButton.click();
        await expect(this.orderconfirmationmessage).toBeVisible();

    }


    async payWithCashOnDelivery() {
        await expect(this.PaymentTitle).toBeVisible;
        await this.paymentMethod.selectOption('Cash on Delivery');
        await this.confimButton.click();
        await expect(this.confirmMessage).toContainText('Payment was successful');
        await this.orderconfirmationButton.click();
        await expect(this.orderconfirmationmessage).toBeVisible();

    }
    async payWithCreditCard() {
        await expect(this.PaymentTitle).toBeVisible;
        await this.paymentMethod.selectOption('Credit Card');
        await this.CreditCardNumber.fill(paymentDetails.cardNumber);
        await this.CreditCardExpirationDate.fill(paymentDetails.expirationDate);
        await this.CreditCardCVV.fill(paymentDetails.cvv);
        await this.CreditCardHolderName.fill(paymentDetails.cardholderName);
        await this.confimButton.click();
        await expect(this.confirmMessage).toContainText('Payment was successful');
        await this.orderconfirmationButton.click();
        await expect(this.orderconfirmationmessage).toBeVisible();
    }

    async payWithBuyNowPayLater() {
        await expect(this.PaymentTitle).toBeVisible;
        await this.paymentMethod.selectOption('Buy Now Pay Later');
        await this.monthlyinstallments.selectOption('3');
        await this.confimButton.click();
        await expect(this.confirmMessage).toContainText('Payment was successful');
        await this.orderconfirmationButton.click();
        await expect(this.orderconfirmationmessage).toBeVisible();
    }

    async payWithGiftCard() {
        await expect(this.PaymentTitle).toBeVisible;
        await this.paymentMethod.selectOption('Gift Card');
        await this.GiftCardNumber.fill(paymentDetails.giftCardNumber);
        await this.GiftCardValidationCode.fill(paymentDetails.giftCardPin);
        await this.confimButton.click();
        await expect(this.confirmMessage).toContainText('Payment was successful');
        await this.orderconfirmationButton.click();
        await expect(this.orderconfirmationmessage).toBeVisible();

    }


    async emptyCartIfNeeded() {
        await this.openCart();

        while (await this.cartRows.count() > 0) {
            await this.deleteButton.first().click();
        }

        await expect(this.cartRows).toHaveCount(0);
        await this.page.goto('https://practicesoftwaretesting.com/');
    }
}


