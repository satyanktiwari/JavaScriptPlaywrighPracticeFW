Feature: Login to internet

Scenario: Login with invalid credentials
    Given I am on the login page
    When I enter username and password which is invalid
    Then I should see an error