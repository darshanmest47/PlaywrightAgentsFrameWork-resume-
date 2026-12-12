import { When, Then } from "./fixtures";

When("I add the onesie and bike light to the cart", async ({
  homePage,
  catalog,
}) => {
  await homePage.addItemToCart(catalog.onesie);
  await homePage.addItemToCart(catalog.bikeLight);
  await homePage.assertCartCount(2);
});

When("I open the cart", async ({ homePage }) => {
  await homePage.openCart();
});

Then("the cart should contain both selected products", async ({
  cartPage,
  catalog,
}) => {
  await cartPage.assertItemCount(2);
  await cartPage.assertItemDetails(catalog.onesie);
  await cartPage.assertItemDetails(catalog.bikeLight);
});

When("I remove the bike light", async ({ cartPage, catalog }) => {
  await cartPage.removeItem(catalog.bikeLight);
});

Then("only the onesie should remain in the cart", async ({
  cartPage,
  homePage,
  catalog,
}) => {
  await cartPage.assertItemCount(1);
  await cartPage.assertItemVisible(catalog.onesie);
  await cartPage.assertItemAbsent(catalog.bikeLight);
  await cartPage.assertCartCount(1);
  await cartPage.continueShopping();
  await homePage.assertInventoryRoute();
  await homePage.assertCartCount(1);
  await homePage.assertProductAction(catalog.onesie, "Remove");
});
