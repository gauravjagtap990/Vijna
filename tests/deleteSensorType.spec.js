const{test,expect}=require('@playwright/test')
const {deleteSensorType} = require('../Pages/deleteSensorType')
const{login}= require('../Pages/login')

test.beforeEach('validlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@1')
    await expect(page.locator("//button[@id='home']")).toBeVisible();
    await page.waitForTimeout(2000);
    await expect(page.locator("//button[normalize-space()='Add Client']")).toBeVisible()
})

test('delete sensor type',async({page})=>{
    const ds=new deleteSensorType(page)
    await ds.deletesensor()
})