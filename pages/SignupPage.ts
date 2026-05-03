import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get titleMr() { return this.page.locator('#id_gender1'); }
  get passwordInput() { return this.page.locator('[data-qa="password"]'); }
  get daysSelect() { return this.page.locator('[data-qa="days"]'); }
  get monthsSelect() { return this.page.locator('[data-qa="months"]'); }
  get yearsSelect() { return this.page.locator('[data-qa="years"]'); }
  
  get firstNameInput() { return this.page.locator('[data-qa="first_name"]'); }
  get lastNameInput() { return this.page.locator('[data-qa="last_name"]'); }
  get companyInput() { return this.page.locator('[data-qa="company"]'); }
  get addressInput() { return this.page.locator('[data-qa="address"]'); }
  get countrySelect() { return this.page.locator('[data-qa="country"]'); }
  get stateInput() { return this.page.locator('[data-qa="state"]'); }
  get cityInput() { return this.page.locator('[data-qa="city"]'); }
  get zipcodeInput() { return this.page.locator('[data-qa="zipcode"]'); }
  get mobileNumberInput() { return this.page.locator('[data-qa="mobile_number"]'); }
  
  get createAccountButton() { return this.page.locator('[data-qa="create-account"]'); }
  get accountCreatedText() { return this.page.locator('[data-qa="account-created"]'); }
  get continueButton() { return this.page.locator('[data-qa="continue-button"]'); }
  get accountDeletedText() { return this.page.locator('[data-qa="account-deleted"]'); }

  async fillAccountInfo(password: string) {
    await this.titleMr.check();
    await this.passwordInput.fill(password);
    await this.daysSelect.selectOption('1');
    await this.monthsSelect.selectOption('1');
    await this.yearsSelect.selectOption('2000');
  }

  async fillAddressInfo(data: any) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.companyInput.fill(data.company);
    await this.addressInput.fill(data.address);
    await this.countrySelect.selectOption(data.country);
    await this.stateInput.fill(data.state);
    await this.cityInput.fill(data.city);
    await this.zipcodeInput.fill(data.zipcode);
    await this.mobileNumberInput.fill(data.mobileNumber);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }
}
