const { BasePage } = require("./BasePage");
const { expect } = require('@playwright/test');
const { testUser } = require('../data/testData.js');



exports.RegisterPage = class RegisterPage extends BasePage{
    
    
    /**
   * @param {import('@playwright/test').Page} page
   */



    constructor(page){
        super(page);

        //registerpage

        this.TitleRegister = page.getByRole('heading', {name: 'Customer registration'});
        this.FirstName= page.getByPlaceholder('First name *')
        this.LastName = page.getByPlaceholder('Your last name *')
        this.BirthDate=  page.getByPlaceholder('YYYY-MM-DD');
        this.country = page.locator('[data-test="country"]');
        this.postalcode = page.getByPlaceholder('Your Postcode *');
        this.housenumber = page.getByPlaceholder('e.g. 42 *');
        this.street = page.getByPlaceholder('Your Street *');
        this.city = page.getByPlaceholder('Your City *');
        this.state = page.getByPlaceholder('Your State *');
        this.phone = page.getByPlaceholder('Your phone *');
        this.email = page.getByPlaceholder('Your email *');
        this.password = page.getByPlaceholder('Your password');
        this.registerButton = page.getByRole('button', {name: 'Register'});

        //loginpage
        this.Email= page.getByPlaceholder('Your email');
        this.Password= page.getByPlaceholder('Your password');
        this.LoginButton= page.getByRole('button', { name: 'Login' });
        this.loginTitle= page.getByRole('heading', {name: 'Login'});
        this.loginTitle= page.getByRole('heading', {name: 'My account'});
        
        this.successMessage = page.locator('[data-test="success-message"]');
        this.forgotPasswordLink = page.locator('[data-test="forgot-password-link"]');
        this.forgotEmailEnter = page.getByPlaceholder('Your email');
        this.forgotPasswordButton = page.locator('[data-test="forgot-password-submit"]')
        this.pageTitle = page.locator('[data-test="page-title"]');

    }
    async navigateToRegister(){
        console.log('go to registration');
        await this.page.goto('https://practicesoftwaretesting.com/auth/register');
        await expect(this.TitleRegister).toBeVisible();

    }
    async registartion(){
        console.log('start registration');
        await this.FirstName.fill(testUser.firstName);
        await this.LastName.fill(testUser.lastName);
        await this.BirthDate.fill(testUser.dob);
        await this.country.selectOption(testUser.country);
        await this.postalcode.fill(testUser.postalCode);
        await this.housenumber.fill(testUser.houseNumber);
        await this.street.fill(testUser.street);
        await this.city.fill(testUser.city);
        await this.state.fill(testUser.state);
        await this.phone.fill(testUser.phone);
        await this.email.fill(testUser.email);
        await this.password.fill(testUser.password);
        await this.registerButton.click();

    }

    async expectRegistrationSuccess() {
        console.log('register success');
        await expect(this.successMessage).toBeVisible();
    }

    async signInAfterRegistration() {
        console.log('go to LogIN');
        await this.page.goto('https://practicesoftwaretesting.com/auth/login');
        await expect(this.loginTitle).toBeVisible();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/auth/login')
        await this.Email.fill(testUser.email);
        await this.Password.fill(testUser.password);
        await this.LoginButton.click();
        await expect(this.SignedInTitle).toBeVisible();
    }


    async forgotPasswordFlow() {
        console.log('forget password');
        await this.page.goto('https://practicesoftwaretesting.com/auth/login');
        await this.forgotPasswordLink.click();
        await this.forgotEmailEnter.fill(testUser.email);
        await this.forgotPasswordButton.click();
        await expect(this.page.getByText('page.forgot-password.confirm')).toBeVisible();
    }
        
}