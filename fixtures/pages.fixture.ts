import { test as base } from '@playwright/test';
import { AuthModalComponent } from '../pages/components/auth-modal.component';
import { ContactModalComponent } from '../pages/components/contact-modal.component';
import { NavbarComponent } from '../pages/components/navbar.component';
import { PlaceOrderModalComponent } from '../pages/components/place-order-modal.component';
import { SweetAlertComponent } from '../pages/components/sweet-alert.component';
import { CartPage } from '../pages/cart.page';
import { HomePage } from '../pages/home.page';

export type PageFixtures = {
  homePage: HomePage;
  cartPage: CartPage;
  navbar: NavbarComponent;
  authModal: AuthModalComponent;
  contactModal: ContactModalComponent;
  placeOrderModal: PlaceOrderModalComponent;
  sweetAlert: SweetAlertComponent;
};

export const pagesTest = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  navbar: async ({ page }, use) => {
    await use(new NavbarComponent(page));
  },
  authModal: async ({ page }, use) => {
    await use(new AuthModalComponent(page));
  },
  contactModal: async ({ page }, use) => {
    await use(new ContactModalComponent(page));
  },
  placeOrderModal: async ({ page }, use) => {
    await use(new PlaceOrderModalComponent(page));
  },
  sweetAlert: async ({ page }, use) => {
    await use(new SweetAlertComponent(page));
  },
});
