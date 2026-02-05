const{test,expect}= require('@playwright/test')

exports.login=
class login{
    constructor(page){
        this.page=page
        this.username='input[name="username"]'
        this.password='input[name="password"]'
        this.login_btn='button[type="submit"]#login'
    }
   
    async login(username, password) {
        await this.page.goto('https://qa.vijna.com')
        await this.page.locator(this.username).fill(username)
        await this.page.locator(this.password).fill(password)
        await  this.page.locator(this.login_btn).click()

    }
}