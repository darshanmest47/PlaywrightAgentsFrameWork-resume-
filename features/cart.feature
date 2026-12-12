@regression @TC_04
Feature: Cart management

  Scenario: TC_04 - Review and update the shopping cart
    Given I am signed in as the standard user
    When I add the onesie and bike light to the cart
    And I open the cart
    Then the cart should contain both selected products
    When I remove the bike light
    Then only the onesie should remain in the cart
