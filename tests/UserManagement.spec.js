const { test, expect } = require('@playwright/test');
const { UserManagement } = require('../Pages/userManagement');
const{login}= require('../Pages/login')
const { beforeEach } = require('node:test')


test.beforeEach('validlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@1')
    await expect(page.locator("//button[@id='home']")).toBeVisible();
    await page.waitForTimeout(2000);
})

test('invite button should be disabled when email is empty',async({page})=>{
    const um = new UserManagement(page);
    await um.inviteUser('');   // leave email empty
    await expect(page.locator('#submit')).toBeDisabled();

})

test('invite new user',async({page})=>{
    const um = new UserManagement(page);
    const email = generateUniqueEmail();
    console.log('Inviting:', email);
    await um.inviteUser(email);
    await expect(page.locator("//div[contains(text(),'Invitation sent successfully')]")).toBeVisible()

})

function generateUniqueEmail() {
  const timestamp = Date.now(); // milliseconds
  return `lily_${timestamp}@yopmail.com`;
}