import { Page } from '@playwright/test';
import { Locators } from '../locators/locators';
import { handleDialog } from '../utils/dialog.util';
import { parsePrice } from '../utils/price.util';
import { BasePage } from './base.page';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async waitForLoaded(): Promise<void> {
    await Promise.race([
      this.page.waitForResponse(
        (response) => response.url().includes('/view') && response.status() === 200
      ),
      this.page.waitForTimeout(500),
    ]);
    await this.waitForVisible(Locators.product.name);
  }

  async getProductName(): Promise<string> {
    await this.waitForVisible(Locators.product.name);
    return this.getText(Locators.product.name);
  }

  async getProductPrice(): Promise<number> {
    const priceText = await this.getText(Locators.product.price);
    return parsePrice(priceText);
  }

  async addToCart(): Promise<string> {
    const message = await handleDialog(
      this.page,
      async () => {
        await Promise.all([
          this.page.waitForResponse(
            (response) => response.url().includes('addtocart') && response.status() === 200
          ),
          this.click(Locators.product.addToCart),
        ]);
      },
      'Product added'
    );
    await this.page.waitForLoadState('domcontentloaded');
    return message;
  }
}
