import { resolve } from "node:path";
import dotenv from "dotenv";
import { expect } from "@playwright/test";
import { test as base } from "playwright-bdd";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import {
  getRequiredEnv,
  getProductByName,
  loadCsv,
  loadJson,
  type CheckoutDetails,
  type ProductRecord,
} from "../utils/helpers";
import { PRODUCT_NAMES } from "../utils/constants";

dotenv.config({ path: resolve(__dirname, "../.env") });

interface UserData {
  standardUser: {
    username: string;
  };
  checkout: CheckoutDetails;
}

interface TestFixtures {
  loginPage: LoginPage;
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  demoCredentials: {
    username: string;
    password: string;
  };
  checkoutDetails: CheckoutDetails;
  catalog: {
    backpack: ProductRecord;
    bikeLight: ProductRecord;
    boltTShirt: ProductRecord;
    fleeceJacket: ProductRecord;
    onesie: ProductRecord;
    redTShirt: ProductRecord;
  };
}

const users = loadJson<UserData>("test-data/users.json");
const products = loadCsv<ProductRecord>("test-data/products.csv");
const catalog = {
  backpack: getProductByName(products, PRODUCT_NAMES.backpack),
  bikeLight: getProductByName(products, PRODUCT_NAMES.bikeLight),
  boltTShirt: getProductByName(products, PRODUCT_NAMES.boltTShirt),
  fleeceJacket: getProductByName(products, PRODUCT_NAMES.fleeceJacket),
  onesie: getProductByName(products, PRODUCT_NAMES.onesie),
  redTShirt: getProductByName(products, PRODUCT_NAMES.redTShirt),
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  demoCredentials: async ({}, use) => {
    await use({
      username: users.standardUser.username,
      password: getRequiredEnv("SAUCEDEMO_PASSWORD"),
    });
  },
  checkoutDetails: async ({}, use) => {
    await use(users.checkout);
  },
  catalog: async ({}, use) => {
    await use(catalog);
  },
});

export { expect };
