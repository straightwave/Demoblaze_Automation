import { test, expect } from '@playwright/test';
import { env } from '../../config/env';
import { DemoBlazeApiClient } from '../../utils/api-client.util';

test.describe('Catalog', () => {
  let apiClient: DemoBlazeApiClient;

  test.beforeAll(async ({ playwright }) => {
    const context = await playwright.request.newContext({ baseURL: env.apiUrl });
    apiClient = new DemoBlazeApiClient(context);
  });

  test('should return product entries', async () => {
    const response = await apiClient.getEntries();
    expect(response.Items).toBeDefined();
    expect(response.Items.length).toBeGreaterThan(0);
    expect(response.Items[0]).toHaveProperty('id');
    expect(response.Items[0]).toHaveProperty('title');
    expect(response.Items[0]).toHaveProperty('price');
  });

  test('should return phones by category', async () => {
    const response = await apiClient.getByCategory('phone');
    expect(response.Items.length).toBeGreaterThan(0);
    response.Items.forEach((item) => {
      expect(item.cat).toBe('phone');
    });
  });

  test('should return laptops by category', async () => {
    const response = await apiClient.getByCategory('notebook');
    expect(response.Items.length).toBeGreaterThan(0);
    response.Items.forEach((item) => {
      expect(item.cat).toBe('notebook');
    });
  });

  test('should return monitors by category', async () => {
    const response = await apiClient.getByCategory('monitor');
    expect(response.Items.length).toBeGreaterThan(0);
    response.Items.forEach((item) => {
      expect(item.cat).toBe('monitor');
    });
  });

  test('should return single product details via view', async () => {
    const entries = await apiClient.getEntries();
    const productId = String(entries.Items[0].id);
    const product = await apiClient.viewProduct(productId);
    expect(product).toBeTruthy();
  });
});
