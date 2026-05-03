import { APIRequestContext } from '@playwright/test';

export class ApiUtils {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createAccount(data: any) {
    return await this.request.post('/api/createAccount', {
      data: new URLSearchParams(data).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  async deleteAccount(email: string, password: string) {
    return await this.request.delete('/api/deleteAccount', {
      data: new URLSearchParams({ email, password }).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }
  
  async verifyLogin(email: string, password?: string) {
    const data: Record<string, string> = { email };
    if (password) data.password = password;
    
    return await this.request.post('/api/verifyLogin', {
      data: new URLSearchParams(data).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }
  
  async searchProduct(search_product?: string) {
    const data: Record<string, string> = {};
    if (search_product) data.search_product = search_product;
    
    return await this.request.post('/api/searchProduct', {
      data: new URLSearchParams(data).toString(),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }
  
  async getProductsList() {
    return await this.request.get('/api/productsList');
  }
  
  async getBrandsList() {
    return await this.request.get('/api/brandsList');
  }
  
  async updateAccount(data: any) {
    return await this.request.put('/api/updateAccount', {
       data: new URLSearchParams(data).toString(),
       headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }
  
  async getUserDetailByEmail(email: string) {
    return await this.request.get(`/api/getUserDetailByEmail?email=${email}`);
  }
}
