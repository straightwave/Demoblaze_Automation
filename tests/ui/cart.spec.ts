import { test, expect } from '../../fixtures';
import { createOrderFormData } from '../../utils/data-generator.util';
import { sumPrices } from '../../utils/price.util';

test.describe('Cart', () => {
  test.setTimeout(120_000);

  test('multi-category items, totals, delete item, and purchase', async ({
    homePage,
    cartPage,
    placeOrderModal,
    sweetAlert,
  }) => {
    await homePage.open();

    await homePage.selectCategory('phone');
    const phonePrice = await homePage.addFirstProductToCart();

    await homePage.selectCategory('notebook');
    const laptopPrice = await homePage.addLastProductToCart();

    await homePage.selectCategory('monitor');
    const monitorPrice = await homePage.addNamedProductToCart('Apple monitor 24');

    await cartPage.open();
    await cartPage.waitForRowCount(3);
    expect(await cartPage.getRowCount()).toBe(3);

    const linePrices = await cartPage.getLineItemPrices();
    const expectedTotal = sumPrices([phonePrice, laptopPrice, monitorPrice]);
    expect(await cartPage.getTotal()).toBe(expectedTotal);
    expect(sumPrices(linePrices)).toBe(expectedTotal);

    await cartPage.deleteItem(1);
    expect(await cartPage.getRowCount()).toBe(2);

    const remainingPrices = await cartPage.getLineItemPrices();
    expect(await cartPage.getTotal()).toBe(sumPrices(remainingPrices));

    await cartPage.openPlaceOrderModal();
    await placeOrderModal.fillAndPurchase(createOrderFormData());

    const alertTitle = await sweetAlert.getTitle();
    expect(alertTitle).toContain('Thank you for your purchase');
    await sweetAlert.confirm();

    await cartPage.open();
    expect(await cartPage.getRowCount()).toBe(0);
  });
});
