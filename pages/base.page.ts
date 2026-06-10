import { Locator, Page } from '@playwright/test';
import { uiUrl, UiPaths } from '../config/urls';
import { Locators } from '../locators/locators';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async goto(path: string = UiPaths.home): Promise<void> {
    await this.page.goto(uiUrl(path));
  }

  async click(selector: string): Promise<void> {
    await this.locator(selector).click();
  }

  async fill(selector: string, value: string): Promise<void> {
    await this.locator(selector).fill(value);
  }

  async getText(selector: string): Promise<string> {
    return (await this.locator(selector).textContent())?.trim() ?? '';
  }

  async isVisible(selector: string): Promise<boolean> {
    return this.locator(selector).isVisible();
  }

  async waitForVisible(selector: string): Promise<void> {
    await this.locator(selector).waitFor({ state: 'visible' });
  }

  async waitForHidden(selector: string): Promise<void> {
    await this.locator(selector).waitFor({ state: 'hidden' });
  }

  getProductLinkByName(productName: string): Locator {
    return this.locator(Locators.home.productLink).filter({ hasText: productName });
  }
}
