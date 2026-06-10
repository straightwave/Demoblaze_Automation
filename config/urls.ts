import { env } from './env';

export const UiPaths = {
  home: 'index.html',
  cart: 'cart.html',
  product: 'prod.html',
} as const;

export const ApiPaths = {
  entries: '/entries',
  login: '/login',
  signup: '/signup',
  bycat: '/bycat',
  view: '/view',
  pagination: '/pagination',
  addtocart: '/addtocart',
  viewcart: '/viewcart',
  deleteitem: '/deleteitem',
  deletecart: '/deletecart',
  check: '/check',
} as const;

export function uiUrl(path: string): string {
  const base = env.baseUrl.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}/${cleanPath}`;
}
