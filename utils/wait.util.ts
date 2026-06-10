import { Page, Response } from '@playwright/test';
import { ApiPaths } from '../config/urls';

export async function waitForApiResponse(
  page: Page,
  pathFragment: string,
  action: () => Promise<void>
): Promise<Response> {
  const responsePromise = page.waitForResponse(
    (response) => response.url().includes(pathFragment) && response.status() === 200
  );
  await action();
  return responsePromise;
}

export async function waitForByCat(page: Page, action: () => Promise<void>): Promise<Response> {
  return waitForApiResponse(page, ApiPaths.bycat, action);
}

export async function waitForPagination(page: Page, action: () => Promise<void>): Promise<Response> {
  return waitForApiResponse(page, ApiPaths.pagination, action);
}

export async function waitForProductGrid(page: Page): Promise<void> {
  await page.locator('#tbodyid .card').first().waitFor({ state: 'visible', timeout: 15_000 });
}
