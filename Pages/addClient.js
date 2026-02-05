const{test,expect}=require('@playwright/test')

exports.addClient=
class addClient{
    constructor(page){
        this.page=page
        this.addClient="//button[normalize-space()='Add Client']"
        this.clientNameInput = 'input[name="name"]'
        this.clientLogoInput = 'input[name="logoImage"]';
        this.addressInput = 'input[name="address"]';
        this.spocSelectButton = page.getByRole('combobox', { name: /spoc/i });
        this.spocSelectoption = 
        this.cancelButton = '#cancel';
        this.save_btn = '#submit';
    }

    async addclient(){
        await this.page.locator(this.addClient).click()
        await this.page.locator(this.clientNameInput).fill('Pune Airport')
        await this.page.setInputFiles(this.clientLogoInput, 'C:\\Users\\GauravJ\\Downloads\\file_example_JPG_100kB (2).jpg');
        await this.page.locator(this.addressInput).fill('Pune Baner')
        const spocDropdown = this.page.locator('button[role="combobox"]').nth(1);
        await spocDropdown.waitFor({ state: 'visible', timeout: 15000 });
        await spocDropdown.click();
        await this.page.waitForTimeout(1000)
        const spocOption = this.page.getByRole('option', { name: 'Tina' }); // change name
        await spocOption.waitFor({ state: 'visible', timeout: 10000 });
        await spocOption.click();
        await this.page.waitForTimeout(1000);
        await this.page.locator(this.save_btn).click()
        await this.page.waitForTimeout(5000);
        await expect(this.page.locator("//div[contains(text(),'Client added successfully')]")).toBeVisible()
        await this.page.waitForTimeout(1000);

    }
}