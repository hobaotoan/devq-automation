import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get nameOnCardInput() { return this.page.locator('[data-qa="name-on-card"]'); }
  get cardNumberInput() { return this.page.locator('[data-qa="card-number"]'); }
  get cvcInput() { return this.page.locator('[data-qa="cvc"]'); }
  get expiryMonthInput() { return this.page.locator('[data-qa="expiry-month"]'); }
  get expiryYearInput() { return this.page.locator('[data-qa="expiry-year"]'); }
  get payAndConfirmBtn() { return this.page.locator('[data-qa="pay-button"]'); }
  
  get orderPlacedText() { return this.page.locator('[data-qa="order-placed"]'); }

  async pay(paymentData: any) {
    await this.nameOnCardInput.fill(paymentData.name);
    await this.cardNumberInput.fill(paymentData.cardNumber);
    await this.cvcInput.fill(paymentData.cvc);
    await this.expiryMonthInput.fill(paymentData.month);
    await this.expiryYearInput.fill(paymentData.year);
    await this.payAndConfirmBtn.click();
  }
}
