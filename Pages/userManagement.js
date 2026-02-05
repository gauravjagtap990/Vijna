const{test,expect}= require('@playwright/test')

class UserManagement {
  constructor(page) {
    this.page = page;
    this.userManagementBtn = "//button[@id='userManagement']";
    this.inviteUserBtn = "//button[@id='Import User']";
    this.emailInput = 'input[name="email"]';
    this.inviteBtn = '#submit';
  }

  async inviteUser(email) {
    await this.page.locator(this.userManagementBtn).click();
    await this.page.locator(this.inviteUserBtn).click();
    await this.page.locator(this.emailInput).fill(email);
    await this.page.locator(this.inviteBtn).click()
  }

  async isInviteButtonDisabled() {
    return await this.page.locator(this.inviteBtn).isDisabled();
  }
}

module.exports = { UserManagement };


