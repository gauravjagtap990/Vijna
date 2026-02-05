const{test,expect}=require('@playwright/test')

exports.addSensorType=
class addSensorType{
    constructor(page){
        this.page=page
        this.sensortype_menu="//button[@id='sensor-type']"
        this.enter_sensor_type='#sensorType'
        this.sensor_unit="//input[@placeholder='Enter Unit']"
        this.sensor_details="//input[@placeholder='Enter Sensor Details']"
        this.add_btn=page.getByRole('button', { name: 'Add' })
        this.uploadfile="//input[@accept='.png,application/pdf,image/jpeg,image/jpg']"
    }

    async addsensensor(){
        await this.page.locator(this.sensortype_menu).click()
        await this.page.locator(this.enter_sensor_type).fill('Test sensor')
        await this.page.locator(this.sensor_unit).fill('tt/ms')
        await this.page.locator(this.sensor_details).fill('India aims for duty-free access for labour-intensive goods in EU trade deal')
        await this.page.setInputFiles(this.uploadfile, 'C:\\Users\\GauravJ\\Downloads\\file_example_JPG_100kB (2).jpg');
        await this.add_btn.click()
        await expect (this.page.getByText('Sensor type added successfully', { exact: true })).toBeVisible()
        await this.page.waitForTimeout(2000)


    }
}