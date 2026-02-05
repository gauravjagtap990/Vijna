const{test,expect}= require('@playwright/test')

exports.sensorList=
class sensorList{
    constructor(page){
        this.page=page
        this.projectcard="(//img[@alt='Project Hero Image'])[1]"
        this.sensorlist_tab= page.getByText('Sensor List', { exact: true })
        this.add_sensor_btn="//span[normalize-space()='Add Sensor']"
        this.select_sensor_type= this.page.locator('input[role="combobox"]');
        this.threshold_min= page.getByRole('textbox', { name: 'Threshold Min*' })
        this.threshold_max= page.getByRole('textbox', { name: 'Threshold Max*' })
        this.enter_location=page.getByRole('textbox', { name: 'Sensor Location*' })
        this.sensor_id= page.getByRole('textbox', { name: 'Sensor Id*' })
        this.save_btn="//button[normalize-space()='Save']"
    }

    async sensorList(){
        await this.page.locator(this.projectcard).click()
        await expect(this.sensorlist_tab).toBeVisible()
        await this.sensorlist_tab.click()
        await this.page.locator(this.add_sensor_btn).click()
        await this.page.waitForTimeout(1500)
        await this.select_sensor_type.click()
        await this.select_sensor_type.waitFor({ state: 'visible', timeout: 15000 });
        await this.select_sensor_type.click({ force: true });
        await this.page.locator('div[role="option"]', {
  hasText: 'Temperature'
        }).click();
        await this.threshold_min.fill('25')
        await this.threshold_max.fill('35')
        await this.enter_location.fill('Pillar1')
        await this.sensor_id.fill('SS11')
        await this.page.locator(this.save_btn).click()
        await this.page.waitForTimeout(1500)
        await expect(this.page.locator("//div[contains(text(),'Project sensor created successfully')]")).toBeVisible()
    }
}