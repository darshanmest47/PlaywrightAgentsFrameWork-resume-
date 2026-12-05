import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import type { CheckoutDetails } from "../utils/helpers";
import type { ProductRecord } from "../utils/helpers";

export class CheckoutPage {
  readonly page: Page;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly finishButton: Locator;
  private readonly itemTotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;
  private readonly thankYouHeading: Locator;
  private readonly dispatchMessage: Locator;
  private readonly cartBadge: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByLabel("First Name");
    this.lastNameInput = page.getByLabel("Last Name");
    this.postalCodeInput = page.getByLabel("Zip/Postal Code");
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
    this.finishButton = page.getByRole("button", { name: "Finish" });
    this.itemTotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);
    this.thankYouHeading = page.getByRole("heading", {
      name: "Thank you for your order!",
    });
    this.dispatchMessage = page.getByText(/Your order has been dispatched/);
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.backHomeButton = page.getByRole("button", { name: "Back Home" });
  }

  async completeInformation(details: CheckoutDetails): Promise<void> {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.postalCodeInput.fill(details.postalCode);
  }

  private orderItem(product: ProductRecord): Locator {
    return this.page.getByText(product.name, { exact: true });
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  async assertInformationFormVisible(): Promise<void> {
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }

  async assertOrderSummary(
    product: ProductRecord,
    totals: { itemTotal: string; tax: string; total: string },
  ): Promise<void> {
    await expect(this.orderItem(product)).toBeVisible();
    await expect(this.itemTotal).toHaveText(totals.itemTotal);
    await expect(this.tax).toHaveText(totals.tax);
    await expect(this.total).toHaveText(totals.total);
  }

  async assertOrderCompleted(): Promise<void> {
    await expect(this.thankYouHeading).toBeVisible();
    await expect(this.dispatchMessage).toBeVisible();
    await expect(this.cartBadge).toHaveCount(0);
  }
}
