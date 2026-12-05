# SauceDemo Core E2E Test Plan

## Application Overview

Five independent primary end-to-end journeys for SauceDemo: authentication, inventory browsing/sorting, product details, cart management, and checkout. The live login page was inspected and lists standard_user plus the shared demo password. Existing workspace conventions include a specs README and an initially empty POM/test-data layout; no root README or existing test-data files are present. Use SAUCEDEMO_BASE_URL for environment-specific host configuration and SAUCEDEMO_PASSWORD for the demo credential. Use JSON for structured checkout/user data if externalized, CSV for product catalog rows if externalized, and utils/constants.ts for stable routes and expected totals. No runtime-generated data is needed for these non-registration demo flows.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC_01 - Sign in as a standard user

**File:** `tests/login.spec.ts`

**Steps:**
  1. Preconditions and test data: Use a fresh browser context. Read the base URL from SAUCEDEMO_BASE_URL; use the public static username standard_user and read its shared demo password from SAUCEDEMO_PASSWORD. Do not store the password in JSON or source code.
    - expect: The app is reachable at the configured base URL.
  2. Open the login page and confirm the Username, Password, and Login controls are visible.
    - expect: The Swag Labs login form is displayed.
    - expect: The page shows the demo username and password hints.
  3. Enter standard_user and the configured password, then submit Login.
    - expect: The browser navigates to /inventory.html.
    - expect: The Products heading and product inventory are visible.
    - expect: No login error is displayed.

### 2. Inventory Browsing

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC_02 - Browse and sort the product inventory by price

**File:** `tests/inventory.spec.ts`

**Steps:**
  1. Preconditions and test data: Start in a fresh context and authenticate with standard_user plus SAUCEDEMO_PASSWORD. Product names and prices are static catalog data; store a larger product table in test-data/products.csv, or use utils/constants.ts for the fixed six-product expected order used here. No runtime-generated data is needed.
    - expect: The authenticated inventory page is available.
  2. Review all six products and the default sort selection.
    - expect: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, and Red T-Shirt are listed.
    - expect: The sort control defaults to Name (A to Z).
  3. Select Price (low to high).
    - expect: The inventory order starts with Sauce Labs Onesie ($7.99), followed by Sauce Labs Bike Light ($9.99).
    - expect: Sauce Labs Fleece Jacket ($49.99) is last.
    - expect: All six products remain listed.

### 3. Product Details

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC_03 - View a product and add it to the cart

**File:** `tests/product.spec.ts`

**Steps:**
  1. Preconditions and test data: Start in a fresh context and authenticate with standard_user plus SAUCEDEMO_PASSWORD. The Backpack's name, detail route/id, description, and price are static catalog data, suitable for products.csv or utils/constants.ts. No runtime-generated values are required.
    - expect: The user is authenticated and the inventory is visible.
  2. Open Sauce Labs Backpack details from the inventory.
    - expect: The product detail page is shown at /inventory-item.html?id=4.
    - expect: The name Sauce Labs Backpack, its description, and price $29.99 are visible.
    - expect: The Add to cart control is available.
  3. Add the Backpack, then return to the product inventory.
    - expect: The cart badge displays 1 after adding the product.
    - expect: Back to products returns to /inventory.html.
    - expect: The Backpack action indicates it is in the cart and the badge remains 1.

### 4. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC_04 - Review and update the shopping cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Preconditions and test data: Start in a fresh context and authenticate with standard_user plus SAUCEDEMO_PASSWORD. Onesie and Bike Light catalog data is static and may be represented in products.csv or utils/constants.ts. Cart state is isolated by the fresh browser context; no runtime-generated values are needed.
    - expect: The authenticated inventory page is visible with an empty cart.
  2. Add Sauce Labs Onesie and Sauce Labs Bike Light, then open the cart.
    - expect: The cart badge displays 2.
    - expect: Both products are listed once with quantity 1 and prices $7.99 and $9.99, respectively.
  3. Remove Sauce Labs Bike Light and choose Continue Shopping.
    - expect: Only Sauce Labs Onesie remains in the cart and the badge displays 1.
    - expect: Continue Shopping returns to /inventory.html.
    - expect: The Onesie remains selected in the cart.

### 5. Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC_05 - Complete checkout for a selected product

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Preconditions and test data: Start in a fresh context and authenticate with standard_user plus SAUCEDEMO_PASSWORD. Add Sauce Labs Onesie as the static product selection. Use non-sensitive checkout values (Ada Lovelace, postal code 10101), stored in test-data/users.json if externalized. Keep expected prices/totals in utils/constants.ts. The base URL and password are environment-based; no dynamic data is required.
    - expect: The authenticated inventory page is visible with an empty cart.
  2. Add Sauce Labs Onesie, open the cart, and select Checkout.
    - expect: The cart contains one Onesie priced at $7.99.
    - expect: The browser opens /checkout-step-one.html and First Name, Last Name, and Zip/Postal Code fields are visible.
  3. Enter Ada Lovelace and postal code 10101, then continue to the order overview.
    - expect: The browser opens /checkout-step-two.html.
    - expect: The overview shows the Onesie, item total $7.99, tax $0.64, and total $8.63.
  4. Select Finish to place the order.
    - expect: The browser opens /checkout-complete.html.
    - expect: Thank you for your order! and the dispatch confirmation are visible.
    - expect: The cart is empty after completion.
