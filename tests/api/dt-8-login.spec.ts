import { test, expect } from '../../utils/fixtures';

test.describe('DT-8: Verify login — valid and invalid and missing params', () => {

  const validEmail = process.env.VALID_USER_EMAIL || 'testautomationuser123@example.com';
  const validPassword = process.env.VALID_USER_PASSWORD || 'SecretPassword123!';

  test('Login with valid credentials @api @smoke @critical', async ({ apiUtils }) => {
    const response = await apiUtils.verifyLogin(validEmail, validPassword);
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');
  });

  test('Login with invalid credentials @api @functional @high', async ({ apiUtils }) => {
    const response = await apiUtils.verifyLogin('invalid@example.com', 'wrongpass');
    expect(response.status()).toBe(200); // the API returns 200 with 404 code
    
    const body = await response.json();
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('Login with missing password @api @functional @medium', async ({ apiUtils }) => {
    const response = await apiUtils.verifyLogin(validEmail);
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, email or password parameter is missing');
  });
});
