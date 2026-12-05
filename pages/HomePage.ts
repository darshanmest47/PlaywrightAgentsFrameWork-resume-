import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import type { ProductRecord } from "../utils/helpers";
import { ROUTES, routePattern, type SortOption } from "../utils/constants";

export class HomePage {
  readonly page: Page;
  private readonly productsHeading: Locator;
  private readonly productNames: Locator;
  private readonly productPrices: Locator;
  private readonly sortControl: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeading = page.getByText("Products", { exact: true });
    this.productNames = page.getByTestId("inventory-item-name");
    this.productPrices = page.getByTestId("inventory-item-price");
    this.sortControl = page.getByLabel("Sort products");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
  }

  private productCard(product: ProductRecord | string): Locator {
    const name = typeof product === "string" ? product : product.name;
    return this.page.getByTestId("inventory-item").filter({ hasText: name });
  }

  async addItemToCart(product: ProductRecord | string): Promise<void> {
    await this.productCard(product)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async openProductDetails(product: ProductRecord | string): Promise<void> {
    const name = typeof product === "string" ? product : product.name;
    await this.productCard(product)
      .getByRole("button", { name: `View details for ${name}` })
      .first()
      .click();
  }

  async selectSortOption(value: SortOption): Promise<void> {
    await this.sortControl.selectOption(value);
  }

  private productActionButton(
    product: ProductRecord | string,
    action: "Add to cart" | "Remove",
  ): Locator {
    return this.productCard(product).getByRole("button", { name: action });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async assertInventoryVisible(): Promise<void> {
    await expect(this.productsHeading).toBeVisible();
  }

  async assertInventoryRoute(): Promise<void> {
    await expect(this.page).toHaveURL(routePattern(ROUTES.inventory));
  }

  async assertInitialInventory(
    expectedNames: readonly string[],
    sortValue: SortOption,
  ): Promise<void> {
    await expect(this.productNames).toHaveText(expectedNames);
    await expect(this.sortControl).toHaveValue(sortValue);
  }

  async assertPriceSortedProducts(
    first: ProductRecord,
    second: ProductRecord,
    last: ProductRecord,
    expectedCount: number,
  ): Promise<void> {
    await expect(this.productNames.first()).toHaveText(first.name);
    await expect(this.productPrices.first()).toHaveText(`$${first.price}`);
    await expect(this.productNames.nth(1)).toHaveText(second.name);
    await expect(this.productPrices.nth(1)).toHaveText(`$${second.price}`);
    await expect(this.productNames.last()).toHaveText(last.name);
    await expect(this.productPrices.last()).toHaveText(`$${last.price}`);
    await expect(this.productNames).toHaveCount(expectedCount);
  }

  async assertCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }

    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }

  async assertProductAction(
    product: ProductRecord | string,
    action: "Add to cart" | "Remove",
  ): Promise<void> {
    await expect(this.productActionButton(product, action)).toBeVisible();
  }
}
