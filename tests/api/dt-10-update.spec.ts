import { test, expect } from '../../utils/fixtures';

test.describe('DT-10: API - User Profile Update and Information Retrieval', () => {
  const email = `update_user_${Date.now()}@example.com`;
  const password = 'ApiPassword123!';

  test.beforeAll(async ({ request }) => {
     // Create a user for update testing using direct request since fixtures aren't in beforeAll
     await request.post('/api/createAccount', {
        data: new URLSearchParams({
            name: 'Original Name',
            email: email,
            password: password,
            title: 'Mr',
            birth_date: '1',
            birth_month: '1',
            birth_year: '2000',
            firstname: 'Original',
            lastname: 'Name',
            company: 'Test Co',
            address1: '123 Test St',
            country: 'United States',
            zipcode: '90001',
            state: 'CA',
            city: 'LA',
            mobile_number: '1234567890'
        }).toString(),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
     });
  });

  test.afterAll(async ({ request }) => {
      await request.delete('/api/deleteAccount', {
          data: new URLSearchParams({ email, password }).toString(),
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
  });

  test('Update and retrieve account @api @functional @high', async ({ apiUtils }) => {
    // 1. Update account
    const updateRes = await apiUtils.updateAccount({
      email: email,
      password: password,
      name: 'Updated Name',
      firstname: 'Updated',
      lastname: 'User',
      address1: '456 New St'
    });
    
    expect(updateRes.status()).toBe(200);
    const updateBody = await updateRes.json();
    expect(updateBody.responseCode).toBe(200);
    expect(updateBody.message).toBe('User updated!');

    // 2. Retrieve account
    const getRes = await apiUtils.getUserDetailByEmail(email);
    expect(getRes.status()).toBe(200);
    const getBody = await getRes.json();
    expect(getBody.responseCode).toBe(200);
    
    // 3. Verify updated details
    expect(getBody.user.name).toBe('Updated Name');
    expect(getBody.user.first_name).toBe('Updated');
    expect(getBody.user.last_name).toBe('User');
    expect(getBody.user.address1).toBe('456 New St');
  });

  test('Retrieve without email param @api @functional @low', async ({ request }) => {
    const res = await request.get('/api/getUserDetailByEmail');
    const body = await res.json();
    expect(body.responseCode).toBe(400);
  });
});
