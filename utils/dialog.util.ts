import { Page } from '@playwright/test';

export async function handleDialog(
  page: Page,
  action: () => Promise<void>,
  expectedMessage?: string | RegExp
): Promise<string> {
  const dialogPromise = page.waitForEvent('dialog');
  await action();
  const dialog = await dialogPromise;
  const message = dialog.message();

  if (expectedMessage !== undefined) {
    if (typeof expectedMessage === 'string') {
      if (!message.includes(expectedMessage)) {
        throw new Error(`Expected dialog "${expectedMessage}" but got "${message}"`);
      }
    } else if (!expectedMessage.test(message)) {
      throw new Error(`Expected dialog matching ${expectedMessage} but got "${message}"`);
    }
  }

  await dialog.accept();
  return message;
}
