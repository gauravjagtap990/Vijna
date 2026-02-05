const{test,expect}=require('@playwright/test')
const {addClientEngineer} = require('../Pages/addClientEngineer')
const{login}= require('../Pages/login')

test.beforeEach('SPOClogin',async({page})=>{
    const lp=new login(page)
    await lp.login('spoc2@yopmail.com', 'Test@123')
    await expect(page.locator("//button[@id='userManagement']")).toBeVisible();
    await page.waitForTimeout(2000);
})

test('add client engineer',async({page})=>{
    const ce=new addClientEngineer(page)
    await ce.addclientengg()
})