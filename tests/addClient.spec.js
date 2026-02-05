const{test,expect}=require('@playwright/test')
const{addClient}=require('../Pages/addClient')
const{login}= require('../Pages/login')
const { beforeEach } = require('node:test')

test.beforeEach('validlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@1')
    await expect(page.locator("//button[@id='home']")).toBeVisible();
    await page.waitForTimeout(2000);
    await expect(page.locator("//button[normalize-space()='Add Client']")).toBeVisible()
})

test('addclient',async({page})=>{
    const ac=new addClient(page)
    await ac.addclient()

})