import { APIRequestContext } from '@playwright/test';
import { ApiPaths } from '../config/urls';
import {
  AddToCartPayload,
  AuthPayload,
  ByCatPayload,
  Category,
  DeleteCartPayload,
  DeleteItemPayload,
  EntriesResponse,
  TestUser,
  ViewCartPayload,
  ViewCartResponse,
  ViewProductPayload,
} from '../types/api.types';
import { generateCartItemId } from './data-generator.util';
import { formatCartCookie, parseAuthToken } from './token.util';

export class DemoBlazeApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async signup(username: string, password: string): Promise<string> {
    const response = await this.request.post(ApiPaths.signup, {
      data: { username, password } satisfies AuthPayload,
    });
    return response.text();
  }

  async login(username: string, password: string): Promise<string> {
    const response = await this.request.post(ApiPaths.login, {
      data: { username, password } satisfies AuthPayload,
    });
    const body = await response.text();
    return parseAuthToken(body);
  }

  async check(token: string): Promise<string> {
    const response = await this.request.post(ApiPaths.check, {
      data: { token },
    });
    return response.text();
  }

  async getEntries(): Promise<EntriesResponse> {
    const response = await this.request.get(ApiPaths.entries);
    return response.json();
  }

  async getByCategory(cat: Category): Promise<EntriesResponse> {
    const response = await this.request.post(ApiPaths.bycat, {
      data: { cat } satisfies ByCatPayload,
    });
    return response.json();
  }

  async viewProduct(id: string): Promise<unknown> {
    const response = await this.request.post(ApiPaths.view, {
      data: { id } satisfies ViewProductPayload,
    });
    return response.json();
  }

  async addToCart(payload: Omit<AddToCartPayload, 'id'> & { id?: string }): Promise<string> {
    const response = await this.request.post(ApiPaths.addtocart, {
      data: {
        id: payload.id ?? generateCartItemId(),
        cookie: formatCartCookie(payload.cookie),
        prod_id: payload.prod_id,
        flag: payload.flag ?? false,
      } satisfies AddToCartPayload,
    });
    return response.text();
  }

  async viewCart(cookie: string, flag = false): Promise<ViewCartResponse> {
    const response = await this.request.post(ApiPaths.viewcart, {
      data: { cookie: formatCartCookie(cookie), flag } satisfies ViewCartPayload,
    });
    return response.json();
  }

  async deleteItem(id: string): Promise<string> {
    const response = await this.request.post(ApiPaths.deleteitem, {
      data: { id } satisfies DeleteItemPayload,
    });
    return response.text();
  }

  async deleteCart(cookie: string): Promise<string> {
    const response = await this.request.post(ApiPaths.deletecart, {
      data: { cookie: formatCartCookie(cookie) } satisfies DeleteCartPayload,
    });
    return response.text();
  }

  async registerAndLogin(user?: TestUser): Promise<TestUser & { token: string }> {
    const credentials = user ?? { username: `api_${Date.now()}`, password: 'TestPass123!' };
    await this.signup(credentials.username, credentials.password);
    const token = await this.login(credentials.username, credentials.password);
    return { ...credentials, token };
  }

  async clearCart(cookie: string): Promise<void> {
    try {
      await this.deleteCart(cookie);
    } catch {
      return;
    }
  }
}
