import { test, expect } from '../../utils/fixtures';

test.describe('DT-2: Authentication - Login and Logout with Valid Credentials', () => {
  const email = process.env.VALID_USER_EMAIL || 'testautomationuser123@example.com';
  const password = process.env.VALID_USER_PASSWORD || 'SecretPassword123!';

  test('Valid login and logout @smoke @functional @critical', async ({ homePage, loginPage, page }) => {
    await homePage.navigate('/');
    await homePage.gotoLogin();

    await expect(page.locator('text=Login to your account')).toBeVisible();
    await loginPage.login(email, password);

    await expect(homePage.loggedInAsText).toBeVisible();
    
    await homePage.logoutLink.click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/.*login/);
  });

  test('Invalid login @functional @high', async ({ homePage, loginPage, page }) => {
    await homePage.navigate('/');
    await homePage.gotoLogin();

    await loginPage.login(email, 'wrongpassword');
    await expect(loginPage.loginError).toBeVisible();
  });
});
