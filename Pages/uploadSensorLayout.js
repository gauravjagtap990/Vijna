const{expect,test}= require('@playwright/test')

exports.uploadSensorLayout=
class uploadSensorLayout{
    constructor(page){
        this.page=page
        this.projectcard="(//img[@alt='Project Hero Image'])[1]"
        this.uploadfile='input[type="file"]';

    
    } 

    async sensorlayoutupload(){
        await this.page.locator(this.projectcard).click()
await this.page.setInputFiles(
  this.uploadfile,
  'C:\\Users\\GauravJ\\Downloads\\katepurna 610-1  (17-02-24)-A3-420x297 (SH- 2) (1)-1.png'
);
await this.page.waitForTimeout(5000)

    }
}