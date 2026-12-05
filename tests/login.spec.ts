import { test, expect } from "../fixtures/testFixture";

test.describe("Authentication", () => {
  test("TC_01 - Sign in as a standard user", async ({
    loginPage,
    demoCredentials,
    homePage,
  }) => {
    await loginPage.goto();
    await loginPage.assertFormVisible();
    await loginPage.assertCredentialHintsVisible();

    await loginPage.login(demoCredentials.username, demoCredentials.password);
    await homePage.assertInventoryRoute();
    await homePage.assertInventoryVisible();
    await loginPage.assertNoLoginError();
  });
});
