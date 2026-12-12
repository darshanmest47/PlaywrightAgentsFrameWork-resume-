@regression @smoke @TC_02
Feature: Inventory browsing

  Scenario: TC_02 - Browse and sort the product inventory by price
    Given I am signed in as the standard user
    When I sort the inventory by price from low to high
    Then the inventory should be sorted with the lowest priced products first
