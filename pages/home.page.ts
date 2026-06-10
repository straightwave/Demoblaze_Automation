import { Page } from '@playwright/test';
import { Category, CategoryLabels, Locators } from '../locators/locators';
import { waitForByCat, waitForPagination, waitForProductGrid } from '../utils/wait.util';
import { BasePage } from './base.page';
import { ProductPage } from '@pages/product.page';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto();
    await waitForProductGrid(this.page);
  }

  async navigateHome(): Promise<void> {
    await this.click(Locators.navbar.home);
    await waitForProductGrid(this.page);
  }

  async selectCategory(category: Category): Promise<void> {
    const selectorMap: Record<Category, string> = {
      phone: Locators.home.categoryPhone,
      notebook: Locators.home.categoryLaptop,
      monitor: Locators.home.categoryMonitor,
    };

    await waitForByCat(this.page, () => this.click(selectorMap[category]));
    await waitForProductGrid(this.page);
  }

  async selectCategoryByLabel(label: string): Promise<void> {
    await waitForByCat(this.page, () =>
      this.click(`a.list-group-item:has-text("${label}")`)
    );
    await waitForProductGrid(this.page);
  }

  async goToNextPage(): Promise<void> {
    await waitForPagination(this.page, () => this.click(Locators.home.nextPage));
    await waitForProductGrid(this.page);
  }

  async goToPrevPage(): Promise<void> {
    await waitForPagination(this.page, () => this.click(Locators.home.prevPage));
    await waitForProductGrid(this.page);
  }

  async getVisibleProductNames(): Promise<string[]> {
    await waitForProductGrid(this.page);
    const texts = await this.locator(Locators.home.productLink).allTextContents();
    return texts.map((text) => text.trim()).filter(Boolean);
  }

  async openProductByName(productName: string): Promise<ProductPage> {
    await this.getProductLinkByName(productName).click();
    await this.page.waitForURL(/prod\.html/);
    const productPage = new ProductPage(this.page);
    await productPage.waitForLoaded();
    return productPage;
  }

  async openFirstProduct(): Promise<ProductPage> {
    const firstLink = this.locator(Locators.home.productLink).first();
    await firstLink.click();
    await this.page.waitForURL(/prod\.html/);
    const productPage = new ProductPage(this.page);
    await productPage.waitForLoaded();
    return productPage;
  }

  async openLastProduct(): Promise<ProductPage> {
    const links = this.locator(Locators.home.productLink);
    await links.last().click();
    await this.page.waitForURL(/prod\.html/);
    const productPage = new ProductPage(this.page);
    await productPage.waitForLoaded();
    return productPage;
  }

  getCategoryLabel(category: Category): string {
    return CategoryLabels[category];
  }

  async addFirstProductToCart(): Promise<number> {
    const productPage = await this.openFirstProduct();
    const price = await productPage.getProductPrice();
    await productPage.addToCart();
    await this.navigateHome();
    return price;
  }

  async addLastProductToCart(): Promise<number> {
    const productPage = await this.openLastProduct();
    const price = await productPage.getProductPrice();
    await productPage.addToCart();
    await this.navigateHome();
    return price;
  }

  async addNamedProductToCart(productName: string): Promise<number> {
    const productPage = await this.openProductByName(productName);
    const price = await productPage.getProductPrice();
    await productPage.addToCart();
    await this.navigateHome();
    return price;
  }
}
