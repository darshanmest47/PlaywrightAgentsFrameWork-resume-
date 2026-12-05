import { test, expect } from "../fixtures/testFixture";
import {
  EXPECTED_ONESIE_TOTALS,
  ROUTES,
  routePattern,
} from "../utils/constants";

test.describe("Checkout", () => {
  test("TC_05 - Complete checkout for a selected product", async ({
    page,
    loginPage,
    demoCredentials,
    homePage,
    cartPage,
    checkoutPage,
    checkoutDetails,
    catalog,
  }) => {
    const onesie = catalog.onesie;
    await loginPage.goto();
    await loginPage.login(demoCredentials.username, demoCredentials.password);
    await expect(page).toHaveURL(routePattern(ROUTES.inventory));

    await homePage.addItemToCart(onesie);
    await homePage.assertCartCount(1);
    await homePage.openCart();
    await cartPage.assertItemDetails(onesie);
    await cartPage.beginCheckout();
    await expect(page).toHaveURL(routePattern(ROUTES.checkoutInformation));

    await checkoutPage.assertInformationFormVisible();
    await checkoutPage.completeInformation(checkoutDetails);
    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL(routePattern(ROUTES.checkoutOverview));
    await checkoutPage.assertOrderSummary(onesie, EXPECTED_ONESIE_TOTALS);

    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(routePattern(ROUTES.checkoutComplete));
    await checkoutPage.assertOrderCompleted();
  });
});
