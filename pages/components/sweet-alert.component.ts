import { Page } from '@playwright/test';
import { Locators } from '../../locators/locators';
import { BasePage } from '../base.page';

export class SweetAlertComponent extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async waitForAlert(): Promise<void> {
    await super.waitForVisible(Locators.sweetAlert.container);
  }

  async getTitle(): Promise<string> {
    await this.waitForAlert();
    return this.getText(Locators.sweetAlert.title);
  }

  async getBodyText(): Promise<string> {
    await this.waitForAlert();
    return this.getText(Locators.sweetAlert.body);
  }

  async confirm(): Promise<void> {
    await this.waitForAlert();
    await this.click(Locators.sweetAlert.confirmButton);
    await this.waitForHidden(Locators.sweetAlert.container);
  }

  async getOrderId(): Promise<string> {
    const body = await this.getBodyText();
    const match = body.match(/Id:\s*(\d+)/i);
    return match?.[1] ?? '';
  }
}
