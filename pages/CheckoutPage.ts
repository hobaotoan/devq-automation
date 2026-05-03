import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get deliveryAddress() { return this.page.locator('#address_delivery'); }
  get orderMessageInput() { return this.page.locator('textarea[name="message"]'); }
  get placeOrderBtn() { return this.page.locator('a[href="/payment"]'); }
  
  async placeOrder(message: string = 'Test order message') {
    await this.orderMessageInput.fill(message);
    await this.placeOrderBtn.click();
  }
}
