const{test,expect}=require('@playwright/test')

exports.addClientEngineer=
class addClientEngineer{
    constructor(page){
        this.page=page
        this.usermanagement_menu="//button[@id='userManagement']"
        this.client_engineer_title= "//button[normalize-space()='Client Engineer']"
        this.invite_user_btn="//button[@id='Import User']"
        this.enter_email="//input[@placeholder='Enter e-mail address']"
        this.invite_btn="//button[@id='submit']"
    } 

    async addclientengg(){
        await this.page.locator(this.usermanagement_menu).click()
        await expect(this.page.locator(this.client_engineer_title)).toBeVisible()
        await this.page.locator(this.invite_user_btn).click()
        await this.page.locator(this.enter_email).fill('jack@yopmail.com')
        await  this.page.locator(this.invite_btn).click()
        await expect (this.page.getByText('Client user sent successfully!', { exact: true })).toBeVisible()

    }


}