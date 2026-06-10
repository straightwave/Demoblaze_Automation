import { test, expect } from '@playwright/test';
import { env } from '../../config/env';
import { DemoBlazeApiClient } from '../../utils/api-client.util';

test.describe('Session', () => {
  let apiClient: DemoBlazeApiClient;

  test.beforeAll(async ({ playwright }) => {
    const context = await playwright.request.newContext({ baseURL: env.apiUrl });
    apiClient = new DemoBlazeApiClient(context);
  });

  test('should support authenticated session cart', async () => {
    const session = await apiClient.registerAndLogin();
    await apiClient.clearCart(session.token);

    await apiClient.addToCart({ cookie: session.token, prod_id: 4 });
    const cart = await apiClient.viewCart(session.token);

    expect(cart.Items.length).toBe(1);
    expect(cart.Items[0].prod_id).toBe(4);

    await apiClient.clearCart(session.token);
  });

  test('should support guest session cart with user cookie format', async () => {
    const guestCookie = `user=${Date.now()}_${Math.random().toString(36).slice(2)}`;
    await apiClient.clearCart(guestCookie);

    await apiClient.addToCart({ cookie: guestCookie, prod_id: 5 });
    const cart = await apiClient.viewCart(guestCookie);

    expect(cart.Items.length).toBe(1);
    expect(cart.Items[0].prod_id).toBe(5);

    await apiClient.clearCart(guestCookie);
  });

  test('authenticated and guest sessions should be isolated', async () => {
    const session = await apiClient.registerAndLogin();
    const guestCookie = `user=guest_${Date.now()}`;

    await apiClient.clearCart(session.token);
    await apiClient.clearCart(guestCookie);

    await apiClient.addToCart({ cookie: session.token, prod_id: 1 });
    await apiClient.addToCart({ cookie: guestCookie, prod_id: 2 });

    const authCart = await apiClient.viewCart(session.token);
    const guestCart = await apiClient.viewCart(guestCookie);

    expect(authCart.Items.length).toBe(1);
    expect(authCart.Items[0].prod_id).toBe(1);
    expect(guestCart.Items.length).toBe(1);
    expect(guestCart.Items[0].prod_id).toBe(2);

    await apiClient.clearCart(session.token);
    await apiClient.clearCart(guestCookie);
  });
});
