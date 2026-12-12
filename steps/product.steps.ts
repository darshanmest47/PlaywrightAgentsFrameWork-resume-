import { When, Then } from "./fixtures";
import { ROUTES, routePattern } from "../utils/constants";

When("I open the backpack product details", async ({
  page,
  homePage,
  catalog,
}) => {
  await homePage.openProductDetails(catalog.backpack);
  await page.waitForURL(routePattern(`${ROUTES.product}?id=${catalog.backpack.id}`));
});

Then("I should see the backpack details", async ({ productPage, catalog }) => {
  await productPage.assertDetails(catalog.backpack);
});

When("I add the backpack to the cart", async ({ productPage }) => {
  await productPage.addItemToCart();
  await productPage.assertCartCount(1);
  await productPage.backToProducts();
});

Then("the backpack should be available to remove from the inventory", async ({
  homePage,
  catalog,
}) => {
  await homePage.assertInventoryRoute();
  await homePage.assertProductAction(catalog.backpack, "Remove");
  await homePage.assertCartCount(1);
});
