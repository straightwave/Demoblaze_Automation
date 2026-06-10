import { test, expect } from '../../fixtures';
import { createOrderFormData } from '../../utils/data-generator.util';
import { sumPrices } from '../../utils/price.util';
import { faker } from '@faker-js/faker';

test.describe('Regression', () => {
  test('full flow across auth, catalog, contact, cart, and checkout', async ({
    testUser,
    homePage,
    navbar,
    authModal,
    contactModal,
    cartPage,
    placeOrderModal,
    sweetAlert,
  }) => {
    await homePage.open();
    await navbar.openSignup();
    const signupMsg = await authModal.signup(testUser.username, testUser.password);
    expect(signupMsg).toContain('Sign up successful');

    await navbar.openLogin();
    await authModal.login(testUser.username, testUser.password);
    expect(await navbar.isLoggedIn()).toBe(true);

    const initialProducts = await homePage.getVisibleProductNames();
    expect(initialProducts.length).toBeGreaterThan(0);

    await homePage.goToNextPage();
    const nextPageProducts = await homePage.getVisibleProductNames();
    expect(nextPageProducts.length).toBeGreaterThan(0);
    await homePage.goToPrevPage();

    await homePage.selectCategory('phone');
    const phonePrice = await homePage.addFirstProductToCart();

    await homePage.selectCategory('notebook');
    const laptopPrice = await homePage.addNamedProductToCart('MacBook air');

    await homePage.selectCategory('monitor');
    const monitorPrice = await homePage.addNamedProductToCart('Apple monitor 24');

    await navbar.openContact();
    const contactMsg = await contactModal.sendMessage(
      faker.internet.email(),
      faker.person.fullName(),
      'Regression test message'
    );
    expect(contactMsg).toContain('Thanks for the message');

    await cartPage.open();
    await expect.poll(() => cartPage.getRowCount(), { timeout: 20_000 }).toBe(3);

    const linePrices = await cartPage.getLineItemPrices();
    const expectedTotal = sumPrices([phonePrice, laptopPrice, monitorPrice]);
    expect(await cartPage.getTotal()).toBe(expectedTotal);
    expect(sumPrices(linePrices)).toBe(expectedTotal);

    await cartPage.openPlaceOrderModal();
    await placeOrderModal.fillAndPurchase(createOrderFormData());

    const purchaseTitle = await sweetAlert.getTitle();
    expect(purchaseTitle).toContain('Thank you for your purchase');
    expect(await sweetAlert.getOrderId()).toBeTruthy();
    await sweetAlert.confirm();

    await cartPage.open();
    expect(await cartPage.getRowCount()).toBe(0);

    await homePage.open();
    await navbar.logout();
    expect(await navbar.isLoginVisible()).toBe(true);

    await navbar.openSignup();
    const duplicateMsg = await authModal.signup(testUser.username, testUser.password);
    expect(duplicateMsg).toContain('This user already exist');
  });
});
