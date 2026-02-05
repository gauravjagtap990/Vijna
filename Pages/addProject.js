const{test,expect}=require('@playwright/test')

exports.addProject=
class addProject{
    constructor(page){
        this.page=page
        this.project_menu="//button[@id='project-type']"
        this.enter_name='input[placeholder="Enter Type"]'
    }

    async addproject(){
        await this.page.locator(this.project_menu).click()
        await this.page.locator(this.enter_name).fill('Test project')
        await this.page.getByRole('button', { name: 'Add' }).click()
        await expect (this.page.getByText('Project type added successfully', { exact: true })).toBeVisible()

    }
}