import { test, expect } from "../fixtures/testFixture";
import {
  EXPECTED_PRODUCTS,
  ROUTES,
  routePattern,
  SORT_OPTIONS,
} from "../utils/constants";

test.describe("Inventory Browsing", () => {
  test("TC_02 - Browse and sort the product inventory by price", async ({
    page,
    loginPage,
    demoCredentials,
    homePage,
    catalog,
  }) => {
    await loginPage.goto();
    await loginPage.login(demoCredentials.username, demoCredentials.password);
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));

    await homePage.assertInitialInventory(
      EXPECTED_PRODUCTS.initialNames,
      SORT_OPTIONS.nameAscending,
    );

    await homePage.selectSortOption(SORT_OPTIONS.priceAscending);
    await homePage.assertPriceSortedProducts(
      catalog.onesie,
      catalog.bikeLight,
      catalog.fleeceJacket,
      EXPECTED_PRODUCTS.count,
    );
  });
});
