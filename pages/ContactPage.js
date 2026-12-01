const { BasePage } = require("./BasePage");
const { expect } = require('@playwright/test');
const { testUser } = require('../data/testData.js');




exports.ContactPage = class ContactPage extends BasePage{ 

    
    /**
   * @param {import('@playwright/test').Page} page
   */

    constructor(page){
        super(page);


        this.ContactButton = page.getByRole('link', {name: 'Contact'});
        this.ContactTitle = page.getByRole('heading', {name: 'Contact'});
        this.firstname = page.getByPlaceholder('Your first name *');
        this.lastname = page.getByPlaceholder('Your last name *');
        this.email = page.getByPlaceholder('Your email *');

        this.subject = page.locator('[data-test="subject"]');
        this.message = page.locator('[data-test="message"]');
        //this.attachment = page.locator('[data-test="attachment"]');
        this.submitButton = page.locator('[data-test="contact-submit"]');
        this.successmessage = page.locator('//div[@class="alert alert-success mt-3"]');
        
        
        
    }

    

    async navigateToContact(){
        await this.ContactButton.click();
        await expect(this.page).toHaveURL('https://practicesoftwaretesting.com/contact');
        await expect(this.ContactTitle).toBeVisible();
    }


    async SubmitContactForm(subject){
        await this.firstname.fill(testUser.firstName);
        await this.lastname.fill(testUser.lastName);
        await this.email.fill(testUser.email);
        await this.subject.selectOption('Return');
        await this.message.fill(testUser.message);
        await this.submitButton.click();
    }

    async verifyContactsubmit(){
        await expect(this.successmessage).toContainText(' Thanks for your message!');
    }


}



