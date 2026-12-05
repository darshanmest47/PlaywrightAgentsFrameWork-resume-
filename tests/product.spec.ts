import { test, expect } from "../fixtures/testFixture";
import { ROUTES, routePattern } from "../utils/constants";

test.describe("Product Details", () => {
  test("TC_03 - View a product and add it to the cart", async ({
    page,
    loginPage,
    demoCredentials,
    homePage,
    productPage,
    catalog,
  }) => {
    const backpack = catalog.backpack;
    await loginPage.goto();
    await loginPage.login(demoCredentials.username, demoCredentials.password);
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));

    await homePage.openProductDetails(backpack);
    await expect(page).toHaveURL(
      routePattern(`${ROUTES.product}?id=${backpack.id}`),
    );
    await productPage.assertDetails(backpack);

    await productPage.addItemToCart();
    await productPage.assertCartCount(1);
    await productPage.backToProducts();
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));
    await homePage.assertProductAction(backpack, "Remove");
    await homePage.assertCartCount(1);
  });
});
