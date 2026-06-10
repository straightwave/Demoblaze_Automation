import { faker } from '@faker-js/faker';
import { OrderFormData, TestUser } from '../types/api.types';

export function uniqueUsername(): string {
  return `qa_${faker.internet.username().toLowerCase().replace(/[^a-z0-9]/g, '')}_${Date.now()}`;
}

export function defaultPassword(): string {
  return 'TestPass123!';
}

export function createTestUser(): TestUser {
  return {
    username: uniqueUsername(),
    password: defaultPassword(),
  };
}

export function createOrderFormData(overrides?: Partial<OrderFormData>): OrderFormData {
  return {
    name: faker.person.fullName(),
    country: faker.location.country(),
    city: faker.location.city(),
    card: faker.finance.creditCardNumber(),
    month: String(faker.number.int({ min: 1, max: 12 })),
    year: String(faker.number.int({ min: 2026, max: 2030 })),
    ...overrides,
  };
}

export function generateCartItemId(): string {
  return faker.string.uuid();
}
