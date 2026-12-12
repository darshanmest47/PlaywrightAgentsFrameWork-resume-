import { Given, When, Then } from "./fixtures";

Given("I open the login page", async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.assertFormVisible();
  await loginPage.assertCredentialHintsVisible();
});

When("I sign in as the standard user", async ({ loginPage, demoCredentials }) => {
  await loginPage.login(demoCredentials.username, demoCredentials.password);
});

Then("I should see the inventory page", async ({ loginPage, homePage }) => {
  await homePage.assertInventoryRoute();
  await homePage.assertInventoryVisible();
  await loginPage.assertNoLoginError();
});
