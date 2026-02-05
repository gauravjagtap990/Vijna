const{test,expect}=require('@playwright/test')

exports.deleteSensorType=
class deleteSensorType{
    constructor(page){
        this.page=page
        this.sensortype_menu="//button[@id='sensor-type']"
        this.delete_icon= page.locator("body > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > table:nth-child(1) > tbody:nth-child(2) > tr:nth-child(1) > td:nth-child(6) > div:nth-child(1) > button:nth-child(2) > svg:nth-child(1)")
        this.delete_btn="//button[normalize-space()='Delete']"
    }  
    async deletesensor(){
        await this.page.locator(this.sensortype_menu).click()
        await this.delete_icon.click()
        await this.page.locator(this.delete_btn).click()
        await expect (this.page.getByText('Sensor type deleted successfully', { exact: true })).toBeVisible()


    } 
        
}