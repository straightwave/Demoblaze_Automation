import { test, expect } from '@playwright/test';
import { env } from '../../config/env';
import { ApiPaths } from '../../config/urls';
import { createTestUser } from '../../utils/data-generator.util';
import { DemoBlazeApiClient } from '../../utils/api-client.util';


test.describe('Authentication', () => {
  let apiClient: DemoBlazeApiClient;

  test.beforeAll(async ({ playwright }) => {
    const context = await playwright.request.newContext({ baseURL: env.apiUrl });
    apiClient = new DemoBlazeApiClient(context);
  });

  test('should signup a new user successfully', async () => {
    const user = createTestUser();
    const response = await apiClient.signup(user.username, user.password);
    const isSuccess =
      response.includes('Sign up successful') || response.trim() === '""' || response.trim() === '';
    expect(isSuccess).toBe(true);

    const token = await apiClient.login(user.username, user.password);
    expect(token).toBeTruthy();
  });

  test('should reject duplicate signup', async () => {
    const user = createTestUser();
    await apiClient.signup(user.username, user.password);
    const response = await apiClient.signup(user.username, user.password);
    expect(response).toContain('This user already exist');
  });

  test('should login and return auth token', async () => {
    const user = createTestUser();
    await apiClient.signup(user.username, user.password);
    const token = await apiClient.login(user.username, user.password);
    expect(token).toBeTruthy();
    expect(token.length).toBeGreaterThan(5);
  });

  test('should validate token via check endpoint', async () => {
    const session = await apiClient.registerAndLogin();
    const response = await apiClient.check(session.token);
    expect(response).toBeTruthy();
  });

  test('should fail login with wrong password', async ({ request }) => {
    const user = createTestUser();
    await apiClient.signup(user.username, user.password);

    const response = await request.post(ApiPaths.login, {
      data: { username: user.username, password: 'WrongPassword!' },
    });
    const body = await response.text();
    expect(body).not.toContain('Auth_token');
  });
});
