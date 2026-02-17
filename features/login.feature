Feature: Login functionality

  Scenario: Successful login
    Given I open the login page
    When I enter username "testuser" and password "password123"
    And I click the login button
    Then I should see the dashboard
