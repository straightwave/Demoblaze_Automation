export interface ProductItem {
  cat: string;
  desc: string;
  id: number;
  img: string;
  price: number;
  title: string;
}

export interface EntriesResponse {
  Items: ProductItem[];
  LastEvaluatedKey?: Record<string, unknown>;
}

export interface CartItem {
  id: string;
  prod_id: number;
  price: number;
  title?: string;
}

export interface ViewCartResponse {
  Items: CartItem[];
}

export interface AddToCartPayload {
  id: string;
  cookie: string;
  prod_id: number;
  flag?: boolean;
}

export interface ViewCartPayload {
  cookie: string;
  flag?: boolean;
}

export interface DeleteCartPayload {
  cookie: string;
}

export interface DeleteItemPayload {
  id: string;
}

export interface AuthPayload {
  username: string;
  password: string;
}

export interface CheckPayload {
  token: string;
}

export interface ByCatPayload {
  cat: Category;
}

export interface ViewProductPayload {
  id: string;
}

export type Category = 'phone' | 'notebook' | 'monitor';

export interface TestUser {
  username: string;
  password: string;
  token?: string;
}

export interface OrderFormData {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}
