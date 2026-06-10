import { Page } from '@playwright/test';
import { Locators } from '../../locators/locators';
import { OrderFormData } from '../../types/api.types';
import { BasePage } from '../base.page';

export class PlaceOrderModalComponent extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async fillOrderForm(data: OrderFormData): Promise<void> {
    await this.waitForVisible(Locators.placeOrderModal.dialog);
    await this.fill(Locators.placeOrderModal.name, data.name);
    await this.fill(Locators.placeOrderModal.country, data.country);
    await this.fill(Locators.placeOrderModal.city, data.city);
    await this.fill(Locators.placeOrderModal.card, data.card);
    await this.fill(Locators.placeOrderModal.month, data.month);
    await this.fill(Locators.placeOrderModal.year, data.year);
  }

  async purchase(): Promise<void> {
    await Promise.all([
      this.page.locator(Locators.sweetAlert.container).waitFor({ state: 'visible', timeout: 30_000 }),
      this.click(Locators.placeOrderModal.purchase),
    ]);
  }

  async fillAndPurchase(data: OrderFormData): Promise<void> {
    await this.fillOrderForm(data);
    await this.purchase();
  }
}
