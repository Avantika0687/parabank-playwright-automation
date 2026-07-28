@registration
Feature: Customer Registration

  Background:
    Given the user is on the registration page
@smoke @positive
  Scenario Outline: Successful customer registration
    When the user registers with "<firstName>" and "<lastName>"
    Then the registration should be successful
     And the user should see the Accounts Overview page

    Examples:
      | firstName | lastName |
      | John      | Smith    |
      | Peter     | Parker   |
      | Tony      | Stark    |

@negative
  Scenario: Registration should fail when mandatory fields are empty

    When the user submits the registration form without entering mandatory details
    Then all mandatory field validation messages should be displayed
    And the registration should not be successful
  