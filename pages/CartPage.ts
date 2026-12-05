import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import type { ProductRecord } from "../utils/helpers";

export class CartPage {
  readonly page: Page;
  private readonly items: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.getByTestId("inventory-item");
    this.continueShoppingButton = page.getByRole("button", {
      name: "Continue Shopping",
    });
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
    this.cartBadge = page.getByTestId("shopping-cart-badge");
  }

  private item(product: ProductRecord | string): Locator {
    const name = typeof product === "string" ? product : product.name;
    return this.items.filter({ hasText: name });
  }

  private itemQuantity(product: ProductRecord | string): Locator {
    return this.item(product).getByText("1", { exact: true });
  }

  async removeItem(product: ProductRecord | string): Promise<void> {
    await this.item(product).getByRole("button", { name: "Remove" }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async beginCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async assertItemCount(expectedCount: number): Promise<void> {
    await expect(this.items).toHaveCount(expectedCount);
  }

  async assertItemDetails(product: ProductRecord): Promise<void> {
    const item = this.item(product);
    await expect(item).toContainText(`$${product.price}`);
    await expect(this.itemQuantity(product)).toBeVisible();
  }

  async assertItemVisible(product: ProductRecord): Promise<void> {
    await expect(this.item(product)).toBeVisible();
  }

  async assertItemAbsent(product: ProductRecord): Promise<void> {
    await expect(this.item(product)).toHaveCount(0);
  }

  async assertCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }

    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }
}
