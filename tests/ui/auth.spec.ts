import { test, expect } from '../../fixtures';

test.describe('Auth', () => {
  test('signup, login, logout, pagination, and negative paths', async ({
    testUser,
    homePage,
    navbar,
    authModal,
  }) => {
    await homePage.open();

    await navbar.openSignup();
    const signupMessage = await authModal.signup(testUser.username, testUser.password);
    expect(signupMessage).toContain('Sign up successful');

    await navbar.openLogin();
    await authModal.login(testUser.username, testUser.password);
    expect(await navbar.isLoggedIn()).toBe(true);
    expect(await navbar.getWelcomeText()).toContain(testUser.username);

    const firstPageProducts = await homePage.getVisibleProductNames();
    expect(firstPageProducts.length).toBeGreaterThan(0);

    await homePage.goToNextPage();
    const secondPageProducts = await homePage.getVisibleProductNames();
    expect(secondPageProducts.length).toBeGreaterThan(0);
    expect(secondPageProducts).not.toEqual(firstPageProducts);

    await homePage.goToPrevPage();
    const backToFirstPage = await homePage.getVisibleProductNames();
    expect(backToFirstPage.length).toBeGreaterThan(0);

    const productPage = await homePage.openFirstProduct();
    const productName = await productPage.getProductName();
    expect(productName).toBeTruthy();
    expect(await productPage.getProductPrice()).toBeGreaterThan(0);

    await homePage.open();
    await navbar.logout();
    expect(await navbar.isLoginVisible()).toBe(true);

    await navbar.openLogin();
    const wrongPasswordMsg = await authModal.loginWithWrongPassword(
      testUser.username,
      'WrongPassword!'
    );
    expect(wrongPasswordMsg).toContain('Wrong password');

    await navbar.openSignup();
    const duplicateMsg = await authModal.signup(testUser.username, testUser.password);
    expect(duplicateMsg).toContain('This user already exist');
  });
});
