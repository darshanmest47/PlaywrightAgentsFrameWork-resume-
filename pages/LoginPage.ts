import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { ROUTES } from "../utils/constants";

export class LoginPage {
  readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly acceptedUsersHint: Locator;
  private readonly passwordHint: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel("Username");
    this.passwordInput = page.getByLabel("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.acceptedUsersHint = page.getByText("Accepted usernames are:");
    this.passwordHint = page.getByText("Password for all users:");
    this.errorMessage = page.getByRole("alert");
  }

  async goto(): Promise<void> {
    await this.page.goto(ROUTES.login);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertFormVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async assertCredentialHintsVisible(): Promise<void> {
    await expect(this.acceptedUsersHint).toBeVisible();
    await expect(this.passwordHint).toBeVisible();
  }

  async assertNoLoginError(): Promise<void> {
    await expect(this.errorMessage).toHaveCount(0);
  }
}
