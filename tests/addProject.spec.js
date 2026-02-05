const{test,expect}=require('@playwright/test')
const {addProject} = require('../Pages/addProject')
const{login}= require('../Pages/login')

test.beforeEach('validlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@1')
    await expect(page.locator("//button[@id='home']")).toBeVisible();
    await page.waitForTimeout(2000);
    await expect(page.locator("//button[normalize-space()='Add Client']")).toBeVisible()
})

test('addproject',async({page})=>{
    const ap= new addProject(page)
    await ap.addproject()
})
