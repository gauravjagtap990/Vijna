const{test,expect}= require('@playwright/test')
const{login}= require('../Pages/login')


test('invlaidlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@12')
    await expect(page.locator("//div[contains(text(),'Invalid username or password')]")).toBeVisible();
    await page.waitForTimeout(2000);
})

test('validdlogin',async({page})=>{
    const lp=new login(page)
    await lp.login('platform@valueaddsofttech.com', 'Welcome@1')
    await expect(page.locator("//button[@id='home']")).toBeVisible();
    await page.waitForTimeout(2000);
})

test('should show error message for empty username and password', async ({page}) => {
    const lp=new login(page)
    await lp.login('', '')
    await expect(page.getByText('Username is required', { exact: true })).toBeVisible();
    await page.waitForTimeout(2000);
    });

test('SPOClogin',async({page})=>{
    const lp=new login(page)
    await lp.login('spoc2@yopmail.com', 'Test@123')
    await expect(page.locator("//button[@id='userManagement']")).toBeVisible();
    await page.waitForTimeout(2000);
})