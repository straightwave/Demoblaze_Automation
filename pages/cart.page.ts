import { Page } from '@playwright/test';
import { Locators } from '../locators/locators';
import { parsePrice } from '../utils/price.util';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse((response) => response.url().includes('viewcart')),
      this.goto('cart.html'),
    ]);
    await this.page.waitForLoadState('domcontentloaded');
    await this.locator(Locators.cart.rows).first().waitFor({ state: 'visible', timeout: 15_000 }).catch(() => {});
  }

  async getRowCount(): Promise<number> {
    return this.locator(Locators.cart.rows).count();
  }

  async waitForRowCount(expected: number, timeoutMs = 20_000): Promise<void> {
    await this.page.waitForFunction(
      ({ selector, count }) => document.querySelectorAll(selector).length === count,
      { selector: Locators.cart.rows, count: expected },
      { timeout: timeoutMs }
    );
  }

  async getLineItemPrices(): Promise<number[]> {
    const rows = this.locator(Locators.cart.rows);
    const count = await rows.count();
    const prices: number[] = [];

    for (let i = 0; i < count; i++) {
      const priceText = await rows.nth(i).locator('td').nth(2).textContent();
      if (priceText) {
        prices.push(parsePrice(priceText));
      }
    }

    return prices;
  }

  async getTotal(): Promise<number> {
    const totalText = await this.getText(Locators.cart.total);
    return parsePrice(totalText);
  }

  async deleteItem(index: number): Promise<void> {
    const rows = this.locator(Locators.cart.rows);
    const expectedCount = (await rows.count()) - 1;
    await Promise.all([
      this.page.waitForResponse(
        (response) => response.url().includes('viewcart') && response.status() === 200
      ),
      this.locator(Locators.cart.rowDelete).nth(index).click(),
    ]);
    await this.page.waitForFunction(
      ({ selector, count }) => document.querySelectorAll(selector).length === count,
      { selector: Locators.cart.rows, count: expectedCount },
      { timeout: 15_000 }
    );
  }

  async openPlaceOrderModal(): Promise<void> {
    await this.click(Locators.cart.placeOrder);
    await this.waitForVisible(Locators.placeOrderModal.dialog);
  }

  async isEmpty(): Promise<boolean> {
    const count = await this.getRowCount();
    return count === 0;
  }
}
