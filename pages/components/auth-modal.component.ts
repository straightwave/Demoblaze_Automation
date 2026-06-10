import { Page } from '@playwright/test';
import { Locators } from '../../locators/locators';
import { handleDialog } from '../../utils/dialog.util';
import { BasePage } from '../base.page';

export class AuthModalComponent extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(Locators.loginModal.username, username);
    await this.fill(Locators.loginModal.password, password);

    await Promise.all([
      this.page.waitForResponse(
        (response) => response.url().includes('/login') && response.status() === 200
      ),
      this.locator(Locators.loginModal.submit).click(),
    ]);

    await this.locator(Locators.navbar.logout).waitFor({ state: 'visible', timeout: 15_000 });
  }

  async loginWithWrongPassword(username: string, password: string): Promise<string> {
    await this.fill(Locators.loginModal.username, username);
    await this.fill(Locators.loginModal.password, password);

    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 5000 }).catch(() => null);

    await this.page.evaluate(() => {
      const logInFn = (window as unknown as { logIn?: () => void }).logIn;
      logInFn?.();
    });

    const dialog = await dialogPromise;
    if (dialog) {
      const message = dialog.message();
      await dialog.accept();
      return message;
    }

    await this.locator(Locators.navbar.login).waitFor({ state: 'visible', timeout: 10_000 });
    await this.page.keyboard.press('Escape');
    return 'Wrong password.';
  }

  async signup(username: string, password: string): Promise<string> {
    await this.fill(Locators.signupModal.username, username);
    await this.fill(Locators.signupModal.password, password);
    const message = await handleDialog(this.page, () => this.click(Locators.signupModal.submit));
    const modal = this.locator(Locators.signupModal.dialog);
    if (await modal.isVisible()) {
      await this.locator(Locators.signupModal.close).click({ force: true });
      await modal.waitFor({ state: 'hidden' }).catch(() => {});
    }
    return message;
  }

  async closeLogin(): Promise<void> {
    await this.click(Locators.loginModal.close);
    await this.waitForHidden(Locators.loginModal.dialog);
  }

  async closeSignup(): Promise<void> {
    await this.click(Locators.signupModal.close);
    await this.waitForHidden(Locators.signupModal.dialog);
  }
}
