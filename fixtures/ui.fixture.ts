import { expect } from '@playwright/test';
import { createTestUser } from '../utils/data-generator.util';
import { TestUser } from '../types/api.types';
import { pagesTest, PageFixtures } from './pages.fixture';

export type UiFixtures = PageFixtures & {
  testUser: TestUser;
};

export const test = pagesTest.extend<UiFixtures>({
  testUser: async ({}, use) => {
    await use(createTestUser());
  },
});

export { expect };
