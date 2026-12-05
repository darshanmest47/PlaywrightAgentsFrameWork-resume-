import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import type { ProductRecord } from "../utils/helpers";

export class ProductPage {
  readonly page: Page;
  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole("button", { name: "Add to cart" });
    this.backToProductsButton = page.getByRole("button", {
      name: "Back to products",
    });
    this.cartBadge = page.getByTestId("shopping-cart-badge");
  }

  private productName(product: ProductRecord): Locator {
    return this.page.getByText(product.name, { exact: true });
  }

  private productPrice(product: ProductRecord): Locator {
    return this.page.getByText(`$${product.price}`, { exact: true });
  }

  private productDescription(product: ProductRecord): Locator {
    return this.page.getByText(product.description, { exact: true });
  }

  async addItemToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }

  async assertDetails(product: ProductRecord): Promise<void> {
    await expect(this.productName(product)).toBeVisible();
    await expect(this.productDescription(product)).toBeVisible();
    await expect(this.productPrice(product)).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }

  async assertCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }

    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }
}
