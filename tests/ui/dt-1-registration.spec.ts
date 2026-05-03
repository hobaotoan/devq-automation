import { test, expect } from '../../utils/fixtures';

test.describe('DT-1: Authentication - User Registration Flow', () => {
  // Requirement updated: "NOTHING TO DO → PLEASE IGNORE THIS TICKET"
  test.skip('DT-1 is deprecated', () => {
    // Ticket DT-1 has been explicitly skipped based on the Jira update.
  });

  const randomEmail = `testuser${Date.now()}@example.com`;
  const name = 'Test User';
  const password = 'TestPassword123!';

  test.skip('User registration flow @smoke @functional @critical', async ({ homePage, loginPage, signupPage, page }) => {
    await homePage.navigate('/');
    await homePage.gotoLogin();

    // Signup
    await expect(page.locator('text=New User Signup!')).toBeVisible();
    await loginPage.signup(name, randomEmail);

    // Fill details
    await expect(page.locator('text=Enter Account Information')).toBeVisible();
    await signupPage.fillAccountInfo(password);
    
    await signupPage.fillAddressInfo({
      firstName: 'Test',
      lastName: 'User',
      company: 'Test Co',
      address: '123 Test St',
      country: 'United States',
      state: 'CA',
      city: 'Los Angeles',
      zipcode: '90001',
      mobileNumber: '1234567890'
    });

    await signupPage.createAccount();
    await expect(signupPage.accountCreatedText).toBeVisible();
    
    await signupPage.continueButton.click();
    await expect(homePage.loggedInAsText).toBeVisible();
    await expect(homePage.loggedInAsText).toContainText(name);

    // Cleanup
    await homePage.deleteAccountLink.click();
    await expect(signupPage.accountDeletedText).toBeVisible();
  });

  test.skip('Registration with existing email @functional @medium', async ({ homePage, loginPage, page }) => {
    await homePage.navigate('/');
    await homePage.gotoLogin();
    
    // Attempt signup with valid user email from env
    await loginPage.signup('Existing User', process.env.VALID_USER_EMAIL || 'testautomationuser123@example.com');
    await expect(loginPage.signupError).toBeVisible();
  });
});
