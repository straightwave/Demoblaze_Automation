import { Page } from '@playwright/test';
import { Locators } from '../../locators/locators';
import { BasePage } from '../base.page';

export class ContactModalComponent extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async sendMessage(email: string, name: string, message: string): Promise<string> {
    await this.fill(Locators.contactModal.email, email);
    await this.fill(Locators.contactModal.name, name);
    await this.fill(Locators.contactModal.message, message);
    return this.submitContactForm('Thanks for the message');
  }

  async sendEmptyMessage(): Promise<string> {
    await this.fill(Locators.contactModal.email, '');
    await this.fill(Locators.contactModal.name, '');
    await this.fill(Locators.contactModal.message, '');
    return this.submitContactForm();
  }

  private async submitContactForm(expectedMessage?: string): Promise<string> {
    const sendButton = this.locator(Locators.contactModal.send);
    await this.page.locator(`${Locators.contactModal.dialog}.show`).waitFor({ state: 'visible' });
    await sendButton.waitFor({ state: 'visible' });

    const dialogPromise = this.page.waitForEvent('dialog');
    await sendButton.evaluate((button: HTMLButtonElement) => {
      setTimeout(() => button.click(), 0);
    });
    const dialog = await dialogPromise;
    const message = dialog.message();

    if (expectedMessage && !message.includes(expectedMessage)) {
      throw new Error(`Expected dialog "${expectedMessage}" but got "${message}"`);
    }

    await dialog.accept();
    await this.dismissModal();
    return message;
  }

  private async dismissModal(): Promise<void> {
    const modal = this.locator(Locators.contactModal.dialog);
    if (!(await modal.isVisible())) {
      return;
    }

    await modal.evaluate((element) => {
      element.classList.remove('show');
      element.setAttribute('aria-hidden', 'true');
      element.style.display = 'none';
      document.body.classList.remove('modal-open');
      document.querySelector('.modal-backdrop')?.remove();
    });
    await modal.waitFor({ state: 'hidden' }).catch(() => {});
  }

  async close(): Promise<void> {
    await this.dismissModal();
  }
}
