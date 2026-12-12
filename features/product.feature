@regression @smoke @TC_03
Feature: Product details

  Scenario: TC_03 - View a product and add it to the cart
    Given I am signed in as the standard user
    When I open the backpack product details
    Then I should see the backpack details
    When I add the backpack to the cart
    Then the backpack should be available to remove from the inventory
