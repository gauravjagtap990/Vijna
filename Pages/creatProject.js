const{test,expect}=require('@playwright/test')

exports.createProject=
class createProject{
    constructor(page){
        this.page=page
        this.project_menu="//button[@id='project']"
        this.add_project_btn="//button[normalize-space()='Add Project']"
        this.projectNameInput = 'input[name="projectName"]';
        this.projectTypeDropdown = page.locator('[role="combobox"]').nth(0);
        this.projectTypeInput = this.projectTypeDropdown.locator('input');
        this.addressInput = page.getByPlaceholder('Enter Address')
        this.startDateButton = '[aria-controls="radix-:r3m:"]';
        this.latitudeInput = 'input[name="latitude"]';
        this.longitudeInput = 'input[name="longitude"]';
        this.assignProjectEngineersInput = '#react-select-15-input';
        this.assignClientEngineersInput = '#react-select-16-input';
        this.projectImageInput = 'input[name="logoImage"]';
        this.projectDescriptionTextarea = 'textarea[name="projectDescription"]';
        this.cancelButton = '#cancel';
        this.submitButton = 'button[type="submit"]';
    }

    async createproject(){
        await this.page.locator(this.add_project_btn).click()
        await this.page.waitForTimeout(2000)
        await this.page.locator(this.projectNameInput).fill('Maha metro1')
         const projectTypeInput = this.page.locator('input[role="combobox"]').first();
  await projectTypeInput.waitFor({ state: 'visible', timeout: 15000 });
  await projectTypeInput.click();
  await projectTypeInput.fill('Road');
  await this.page.keyboard.press('Enter');
  await this.page.waitForTimeout(3000)
        const addressField = this.page.locator('input[name="address"], textarea[name="address"]');
await this.page.waitForTimeout(2000)
await addressField.scrollIntoViewIfNeeded();
await addressField.click({ force: true });
await addressField.fill('Pune Baner');

        await this.page.locator(this.latitudeInput).fill('106.678')
        await this.page.locator(this.longitudeInput).fill('110.754')

        const porjecteggdrp=this.page.locator('input[role="combobox"]').nth(1)
        await porjecteggdrp.click()
        const projecteggoption=this.page.getByText('Rohit Project engineer', { exact: true })
        await projecteggoption.waitFor({ state: 'visible', timeout: 10000 });
        await projecteggoption.click()
        // ===== Client Engineer selection =====

// locate input using label-relative approach (good)
const clientEngineerInput = this.page
  .locator('text=Assign Client Engineers')
  .locator('..')
  .locator('..')
  .locator('input[role="combobox"]')
  .last();


// wait + open dropdown
await this.page.waitForTimeout(2000)
//await clientEngineerInput.scrollIntoViewIfNeeded();
await clientEngineerInput.click({ force: true });

// type to load options
await clientEngineerInput.fill('Jack');

// wait for option
const clientEngineerOption = this.page.locator('div[role="option"]', {
  hasText: 'Jack'
});

await clientEngineerOption.waitFor({ state: 'visible', timeout: 10000 });
await clientEngineerOption.click();
await this.page.locator(this.submitButton).click()
await this.page.waitForTimeout(1000);
const toaster = this.page.getByText('Project created successfully');
await expect(toaster).toBeVisible();

    }

}