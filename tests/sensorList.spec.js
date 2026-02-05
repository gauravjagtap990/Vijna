const{test,expect}=require('@playwright/test')
const { sensorList } = require('../Pages/sensorList')
const { login } = require('../Pages/login')

test.beforeEach('SPOClogin',async({page})=>{
    const lp=new login(page)
    await lp.login('spoc2@yopmail.com', 'Test@123')
    await expect(page.locator("//button[@id='userManagement']")).toBeVisible();
    await page.waitForTimeout(2000);
})


test('addsensor',async({page})=>{
    const as=new sensorList(page)
    await as.sensorList()
})

test('delete sensor',async({page})=>{
    await page.locator("(//img[@alt='Project Hero Image'])[1]").click()
    await page.getByText('Sensor List', { exact: true }).click()
})