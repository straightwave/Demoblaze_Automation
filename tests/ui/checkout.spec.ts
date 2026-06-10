import { test, expect } from '../../fixtures';
import { createOrderFormData } from '../../utils/data-generator.util';

test.describe('Checkout', () => {
  test('login, add product from UI, and complete purchase', async ({
    testUser,
    homePage,
    navbar,
    authModal,
    cartPage,
    placeOrderModal,
    sweetAlert,
  }) => {
    await homePage.open();

    await navbar.openSignup();
    await authModal.signup(testUser.username, testUser.password);

    await navbar.openLogin();
    await authModal.login(testUser.username, testUser.password);
    expect(await navbar.isLoggedIn()).toBe(true);

    await homePage.selectCategory('notebook');
    const productPage = await homePage.openProductByName('MacBook air');
    expect(await productPage.getProductName()).toContain('MacBook');
    const productPrice = await productPage.getProductPrice();
    await productPage.addToCart();

    await cartPage.open();
    expect(await cartPage.getRowCount()).toBeGreaterThanOrEqual(1);
    expect(await cartPage.getTotal()).toBeGreaterThanOrEqual(productPrice);

    await cartPage.openPlaceOrderModal();
    await placeOrderModal.fillAndPurchase(createOrderFormData());

    const alertTitle = await sweetAlert.getTitle();
    expect(alertTitle).toContain('Thank you for your purchase');

    const bodyText = await sweetAlert.getBodyText();
    expect(bodyText).toContain('Amount');
    expect(await sweetAlert.getOrderId()).toBeTruthy();

    await sweetAlert.confirm();
    await cartPage.open();
    expect(await cartPage.getRowCount()).toBe(0);
  });
});
