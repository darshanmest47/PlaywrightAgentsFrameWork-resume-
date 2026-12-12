import { Given, When, Then } from "./fixtures";
import { EXPECTED_PRODUCTS, SORT_OPTIONS } from "../utils/constants";

Given("I am signed in as the standard user", async ({
  loginPage,
  demoCredentials,
  homePage,
}) => {
  await loginPage.goto();
  await loginPage.login(demoCredentials.username, demoCredentials.password);
  await homePage.assertInventoryRoute();
});

When("I sort the inventory by price from low to high", async ({ homePage }) => {
  await homePage.assertInitialInventory(
    EXPECTED_PRODUCTS.initialNames,
    SORT_OPTIONS.nameAscending,
  );
  await homePage.selectSortOption(SORT_OPTIONS.priceAscending);
});

Then("the inventory should be sorted with the lowest priced products first", async ({
  homePage,
  catalog,
}) => {
  await homePage.assertPriceSortedProducts(
    catalog.onesie,
    catalog.bikeLight,
    catalog.fleeceJacket,
    EXPECTED_PRODUCTS.count,
  );
});
