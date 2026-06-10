import { Page } from '@playwright/test';
import { Locators } from '../../locators/locators';
import { BasePage } from '../base.page';

export class NavbarComponent extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private async dismissOpenModals(): Promise<void> {
    await this.page.keyboard.press('Escape');
    await this.page.locator(Locators.loginModal.dialog).waitFor({ state: 'hidden' }).catch(() => {});
    await this.page.locator(Locators.signupModal.dialog).waitFor({ state: 'hidden' }).catch(() => {});
    await this.page.locator(Locators.contactModal.dialog).waitFor({ state: 'hidden' }).catch(() => {});
  }

  private async openModal(triggerSelector: string, fieldSelector: string): Promise<void> {
    await this.dismissOpenModals();
    const field = this.page.locator(fieldSelector);

    for (let attempt = 0; attempt < 3; attempt++) {
      await this.locator(triggerSelector).click({ force: true });
      try {
        await field.waitFor({ state: 'visible', timeout: 5000 });
        return;
      } catch {
        await this.page.keyboard.press('Escape');
      }
    }

    await field.waitFor({ state: 'visible', timeout: 15_000 });
  }

  async openLogin(): Promise<void> {
    await this.openModal(Locators.navbar.login, Locators.loginModal.username);
  }

  async openSignup(): Promise<void> {
    await this.openModal(Locators.navbar.signup, Locators.signupModal.username);
  }

  async openContact(): Promise<void> {
    await this.openModal(Locators.navbar.contact, Locators.contactModal.email);
  }

  async openCart(): Promise<void> {
    if (this.page.url().includes('cart.html')) {
      const viewCartPromise = this.page
        .waitForResponse((response) => response.url().includes('viewcart'))
        .catch(() => null);
      await this.page.reload({ waitUntil: 'domcontentloaded' });
      await viewCartPromise;
      return;
    }

    await Promise.all([
      this.page.waitForResponse((response) => response.url().includes('viewcart')),
      this.click(Locators.navbar.cart),
    ]);
    await this.page.waitForURL(/cart\.html/);
  }

  async logout(): Promise<void> {
    await this.click(Locators.navbar.logout);
    await this.waitForVisible(Locators.navbar.login);
  }

  async getWelcomeText(): Promise<string> {
    return this.getText(Locators.navbar.welcomeUser);
  }

  async isLoggedIn(): Promise<boolean> {
    return this.isVisible(Locators.navbar.logout);
  }

  async isLoginVisible(): Promise<boolean> {
    return this.isVisible(Locators.navbar.login);
  }
}
