@regression @smoke @TC_01
Feature: Authentication

  Scenario: TC_01 - Sign in as a standard user
    Given I open the login page
    When I sign in as the standard user
    Then I should see the inventory page
