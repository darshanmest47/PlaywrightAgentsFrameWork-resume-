import { When, Then } from "./fixtures";
import { EXPECTED_ONESIE_TOTALS, ROUTES, routePattern } from "../utils/constants";

When("I add the onesie to the cart and open checkout", async ({
  homePage,
  cartPage,
  checkoutPage,
  catalog,
}) => {
  await homePage.addItemToCart(catalog.onesie);
  await homePage.assertCartCount(1);
  await homePage.openCart();
  await cartPage.assertItemDetails(catalog.onesie);
  await cartPage.beginCheckout();
  await checkoutPage.page.waitForURL(routePattern(ROUTES.checkoutInformation));
  await checkoutPage.assertInformationFormVisible();
});

When("I complete the checkout information", async ({
  checkoutPage,
  checkoutDetails,
}) => {
  await checkoutPage.completeInformation(checkoutDetails);
  await checkoutPage.continueToOverview();
});

Then("I should see the onesie order summary", async ({
  checkoutPage,
  catalog,
}) => {
  await checkoutPage.page.waitForURL(routePattern(ROUTES.checkoutOverview));
  await checkoutPage.assertOrderSummary(catalog.onesie, EXPECTED_ONESIE_TOTALS);
});

When("I finish the order", async ({ checkoutPage }) => {
  await checkoutPage.finishOrder();
  await checkoutPage.page.waitForURL(routePattern(ROUTES.checkoutComplete));
});

Then("the order should be completed", async ({ checkoutPage }) => {
  await checkoutPage.assertOrderCompleted();
});
