import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactUsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get getInTouchHeader() { return this.page.locator('h2:has-text("Get In Touch")'); }
  get nameInput() { return this.page.locator('[data-qa="name"]'); }
  get emailInput() { return this.page.locator('[data-qa="email"]'); }
  get subjectInput() { return this.page.locator('[data-qa="subject"]'); }
  get messageInput() { return this.page.locator('[data-qa="message"]'); }
  get uploadFileInput() { return this.page.locator('input[name="upload_file"]'); }
  get submitBtn() { return this.page.locator('[data-qa="submit-button"]'); }
  get successMessage() { return this.page.locator('.contact-form .alert-success'); }
  get homeBtn() { return this.page.locator('a.btn.btn-success'); }

  async submitContact(data: any, filePath?: string) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
    
    if (filePath) {
      await this.uploadFileInput.setInputFiles(filePath);
    }

    // Handle alert dialog - wait for dialog or assume it accepts automatically depending on implementation
    this.page.on('dialog', async dialog => {
      await dialog.accept();
    });
    
    // We let spec click it and wait
  }
}
