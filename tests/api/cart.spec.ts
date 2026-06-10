import { test, expect } from '@playwright/test';
import { env } from '../../config/env';
import { DemoBlazeApiClient } from '../../utils/api-client.util';
import { generateCartItemId } from '../../utils/data-generator.util';

test.describe('Cart', () => {
  let apiClient: DemoBlazeApiClient;
  let sessionToken: string;

  test.beforeEach(async ({ playwright }) => {
    const context = await playwright.request.newContext({ baseURL: env.apiUrl });
    apiClient = new DemoBlazeApiClient(context);
    const session = await apiClient.registerAndLogin();
    sessionToken = session.token;
    await apiClient.clearCart(sessionToken);
  });

  test.afterEach(async () => {
    await apiClient.clearCart(sessionToken);
  });

  test('should add item to cart and view it', async () => {
    const itemId = generateCartItemId();
    await apiClient.addToCart({
      id: itemId,
      cookie: sessionToken,
      prod_id: 1,
    });

    const cart = await apiClient.viewCart(sessionToken);
    expect(cart.Items.length).toBe(1);
    expect(cart.Items[0].prod_id).toBe(1);
  });

  test('should add multiple items and verify count', async () => {
    await apiClient.addToCart({ cookie: sessionToken, prod_id: 1 });
    await apiClient.addToCart({ cookie: sessionToken, prod_id: 2 });

    const cart = await apiClient.viewCart(sessionToken);
    expect(cart.Items.length).toBe(2);
  });

  test('should delete single item from cart', async () => {
    const itemId = generateCartItemId();
    await apiClient.addToCart({ id: itemId, cookie: sessionToken, prod_id: 1 });
    await apiClient.addToCart({ cookie: sessionToken, prod_id: 2 });

    await apiClient.deleteItem(itemId);

    const cart = await apiClient.viewCart(sessionToken);
    expect(cart.Items.length).toBe(1);
  });

  test('should clear entire cart via deletecart', async () => {
    await apiClient.addToCart({ cookie: sessionToken, prod_id: 1 });
    await apiClient.addToCart({ cookie: sessionToken, prod_id: 3 });

    const deleteResponse = await apiClient.deleteCart(sessionToken);
    expect(deleteResponse.toLowerCase()).toMatch(/delete|deleted/);

    const cart = await apiClient.viewCart(sessionToken);
    expect(cart.Items.length).toBe(0);
  });
});
