export const Locators = {
  navbar: {
    home: '.navbar-brand',
    contact: 'a.nav-link:has-text("Contact")',
    aboutUs: 'a.nav-link:has-text("About us")',
    cart: '#cartur',
    login: '#login2',
    logout: '#logout2',
    signup: '#signin2',
    welcomeUser: '#nameofuser',
  },

  home: {
    productGrid: '#tbodyid',
    productLink: '#tbodyid .card-title a',
    categoryPhone: 'a.list-group-item:has-text("Phones")',
    categoryLaptop: 'a.list-group-item:has-text("Laptops")',
    categoryMonitor: 'a.list-group-item:has-text("Monitors")',
    nextPage: '#next2',
    prevPage: '#prev2',
    carousel: '.carousel-inner',
  },

  product: {
    container: '#tbodyid',
    name: '#tbodyid h2',
    price: '#tbodyid h3',
    description: '#tbodyid .description',
    addToCart: '#tbodyid a.btn-success',
  },

  cart: {
    table: '.table, #tbodyid',
    rows: '.table tbody tr',
    rowPrice: 'td:nth-child(3)',
    rowDelete: 'td a',
    total: '#totalp',
    placeOrder: 'button.btn.btn-success',
  },

  loginModal: {
    dialog: '#logInModal',
    username: '#loginusername',
    password: '#loginpassword',
    submit: '#logInModal button:has-text("Log in")',
    close: '#logInModal .close',
  },

  signupModal: {
    dialog: '#signInModal',
    username: '#sign-username',
    password: '#sign-password',
    submit: '#signInModal button:has-text("Sign up")',
    close: '#signInModal .close',
  },

  contactModal: {
    dialog: '#exampleModal',
    email: '#recipient-email',
    name: '#recipient-name',
    message: '#message-text',
    send: '#exampleModal button:has-text("Send message")',
    close: '#exampleModal .close',
  },

  placeOrderModal: {
    dialog: '#orderModal',
    name: '#name',
    country: '#country',
    city: '#city',
    card: '#card',
    month: '#month',
    year: '#year',
    purchase: '#orderModal button:has-text("Purchase")',
    close: '#orderModal .close',
  },

  sweetAlert: {
    container: '.sweet-alert',
    title: '.sweet-alert h2',
    body: '.sweet-alert p',
    confirmButton: '.sa-confirm-button-container button',
  },
} as const;

export type Category = 'phone' | 'notebook' | 'monitor';

export const CategoryLabels: Record<Category, string> = {
  phone: 'Phones',
  notebook: 'Laptops',
  monitor: 'Monitors',
};
