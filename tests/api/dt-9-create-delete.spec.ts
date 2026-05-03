import { test, expect } from '../../utils/fixtures';

test.describe('DT-9: API - User Account Creation and Deletion Lifecycle', () => {
  const email = `api_user_${Date.now()}@example.com`;
  const password = 'ApiPassword123!';

  test('Create and delete account flow @api @functional @critical', async ({ apiUtils }) => {
    // 1. Create account
    const createRes = await apiUtils.createAccount({
      name: 'API User',
      email: email,
      password: password,
      title: 'Mr',
      birth_date: '1',
      birth_month: '1',
      birth_year: '2000',
      firstname: 'API',
      lastname: 'User',
      company: 'API Co',
      address1: '123 API St',
      address2: '',
      country: 'United States',
      zipcode: '90001',
      state: 'CA',
      city: 'Los Angeles',
      mobile_number: '1234567890'
    });
    
    expect(createRes.status()).toBe(200);
    const createBody = await createRes.json();
    expect(createBody.responseCode).toBe(201);
    expect(createBody.message).toBe('User created!');

    // 2. Duplicate create
    const duplicateRes = await apiUtils.createAccount({
        name: 'API User',
        email: email,
        password: password
    });
    const duplicateBody = await duplicateRes.json();
    expect(duplicateBody.responseCode).toBe(400);

    // 3. Delete account
    const deleteRes = await apiUtils.deleteAccount(email, password);
    expect(deleteRes.status()).toBe(200);
    const deleteBody = await deleteRes.json();
    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toBe('Account deleted!');

    // 4. Verify deletion (login fails)
    const loginRes = await apiUtils.verifyLogin(email, password);
    const loginBody = await loginRes.json();
    expect(loginBody.responseCode).toBe(404);
  });
});
