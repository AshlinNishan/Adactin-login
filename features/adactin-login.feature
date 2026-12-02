Feature: Adactin Hotel App login

  Scenario: A valid user logs in
    Given I open the Adactin login page
    When I log in with the valid account
    Then I should see the hotel search page
