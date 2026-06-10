import { test, expect } from '../../fixtures';
import { createOrderFormData } from '../../utils/data-generator.util';
import { faker } from '@faker-js/faker';

test.describe('Contact', () => {
  test('contact form, cart persistence, and checkout with minimal card', async ({
    homePage,
    navbar,
    contactModal,
    cartPage,
    placeOrderModal,
    sweetAlert,
  }) => {
    await homePage.open();
    await homePage.selectCategory('monitor');
    await homePage.addFirstProductToCart();

    await navbar.openContact();
    const contactMessage = await contactModal.sendMessage(
      faker.internet.email(),
      faker.person.fullName(),
      faker.lorem.sentence()
    );
    expect(contactMessage).toContain('Thanks for the message');

    await navbar.openContact();
    const emptyContactMessage = await contactModal.sendEmptyMessage();
    expect(emptyContactMessage).toContain('Thanks for the message');

    await cartPage.open();
    expect(await cartPage.getRowCount()).toBeGreaterThanOrEqual(1);

    await cartPage.openPlaceOrderModal();
    await placeOrderModal.fillAndPurchase(
      createOrderFormData({ card: '1', month: '1', year: '2026' })
    );

    const alertTitle = await sweetAlert.getTitle();
    expect(alertTitle).toContain('Thank you for your purchase');
    await sweetAlert.confirm();

    await cartPage.open();
    expect(await cartPage.getRowCount()).toBe(0);
  });
});
