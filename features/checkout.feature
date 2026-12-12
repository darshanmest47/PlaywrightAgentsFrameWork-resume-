@regression @smoke @TC_05
Feature: Checkout

  Scenario: TC_05 - Complete checkout for a selected product
    Given I am signed in as the standard user
    When I add the onesie to the cart and open checkout
    And I complete the checkout information
    Then I should see the onesie order summary
    When I finish the order
    Then the order should be completed
