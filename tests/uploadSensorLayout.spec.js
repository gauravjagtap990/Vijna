const{test,expect}=require('@playwright/test')
const { uploadSensorLayout } = require('../Pages/uploadSensorLayout')
const { login } = require('../Pages/login')
const { beforeEach } = require('node:test')

test.beforeEach('SPOClogin',async({page})=>{
    const lp=new login(page)
    await lp.login('spoc2@yopmail.com', 'Test@123')
    await expect(page.locator("//button[@id='userManagement']")).toBeVisible();
    await page.waitForTimeout(2000);
})

test('upload sensor layput',async({page})=>{
const sl=new uploadSensorLayout(page)
await sl.sensorlayoutupload()
})