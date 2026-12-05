import { test, expect } from "../fixtures/testFixture";
import { ROUTES, routePattern } from "../utils/constants";

test.describe("Cart Management", () => {
  test("TC_04 - Review and update the shopping cart", async ({
    page,
    loginPage,
    demoCredentials,
    homePage,
    cartPage,
    catalog,
  }) => {
    const { onesie, bikeLight } = catalog;
    await loginPage.goto();
    await loginPage.login(demoCredentials.username, demoCredentials.password);
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));

    await homePage.addItemToCart(onesie);
    await homePage.addItemToCart(bikeLight);
    await homePage.assertCartCount(2);
    await homePage.openCart();

    await cartPage.assertItemCount(2);
    await cartPage.assertItemDetails(onesie);
    await cartPage.assertItemDetails(bikeLight);
    await cartPage.removeItem(bikeLight);
    await cartPage.assertItemCount(1);
    await cartPage.assertItemVisible(onesie);
    await cartPage.assertItemAbsent(bikeLight);
    await cartPage.assertCartCount(1);

    await cartPage.continueShopping();
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));
    await homePage.assertCartCount(1);
    await homePage.assertProductAction(onesie, "Remove");
  });
});
