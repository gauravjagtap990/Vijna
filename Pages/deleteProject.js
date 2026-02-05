const{test,expect}=require('@playwright/test')

exports.deleteProject=
class deleteProject{
    constructor(page){
        this.page=page
        this.project_menu="//button[@id='project-type']"
        this.delete_icon="body > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > table:nth-child(1) > tbody:nth-child(2) > tr:nth-child(1) > td:nth-child(3) > div:nth-child(1) > button:nth-child(2) > svg:nth-child(1)"
        this.delete_btn="//button[normalize-space()='Delete']"
    }

    async deleteproject(){
        await this.page.locator(this.project_menu).click()
        await this.page.locator(this.delete_icon).click()
        await this.page.locator(this.delete_btn).click()
        await expect (this.page.getByText('Project type deleted successfully', { exact: true })).toBeVisible()


    }
}
