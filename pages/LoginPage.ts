import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Signup locators
  get signupNameInput() { return this.page.locator('[data-qa="signup-name"]'); }
  get signupEmailInput() { return this.page.locator('[data-qa="signup-email"]'); }
  get signupButton() { return this.page.locator('[data-qa="signup-button"]'); }
  get signupError() { return this.page.locator('text=Email Address already exist!'); }

  // Login locators
  get loginEmailInput() { return this.page.locator('[data-qa="login-email"]'); }
  get loginPasswordInput() { return this.page.locator('[data-qa="login-password"]'); }
  get loginButton() { return this.page.locator('[data-qa="login-button"]'); }
  get loginError() { return this.page.locator('text=Your email or password is incorrect!'); }

  async signup(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async login(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }
}
