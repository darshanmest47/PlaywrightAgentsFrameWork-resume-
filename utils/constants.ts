export const DEFAULT_BASE_URL = "https://www.saucedemo.com";

export const ROUTES = {
  login: "/",
  inventory: "/inventory.html",
  product: "/inventory-item.html",
  cart: "/cart.html",
  checkoutInformation: "/checkout-step-one.html",
  checkoutOverview: "/checkout-step-two.html",
  checkoutComplete: "/checkout-complete.html",
} as const;

export const SORT_OPTIONS = {
  nameAscending: "az",
  nameDescending: "za",
  priceAscending: "lohi",
  priceDescending: "hilo",
} as const;

export type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];

export const PRODUCT_NAMES = {
  backpack: "Sauce Labs Backpack",
  bikeLight: "Sauce Labs Bike Light",
  boltTShirt: "Sauce Labs Bolt T-Shirt",
  fleeceJacket: "Sauce Labs Fleece Jacket",
  onesie: "Sauce Labs Onesie",
  redTShirt: "Test.allTheThings() T-Shirt (Red)",
} as const;

export function routePattern(route: string): RegExp {
  const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`${escapedRoute}$`);
}

export const EXPECTED_PRODUCTS = {
  count: 6,
  initialNames: [
    PRODUCT_NAMES.backpack,
    PRODUCT_NAMES.bikeLight,
    PRODUCT_NAMES.boltTShirt,
    PRODUCT_NAMES.fleeceJacket,
    PRODUCT_NAMES.onesie,
    PRODUCT_NAMES.redTShirt,
  ],
} as const;

export const EXPECTED_ONESIE_TOTALS = {
  itemTotal: "Item total: $7.99",
  tax: "Tax: $0.64",
  total: "Total: $8.63",
} as const;

export const DEFAULT_TIMEOUT_MS = 10_000;
