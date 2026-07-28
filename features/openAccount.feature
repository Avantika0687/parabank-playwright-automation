@openAccount
Feature: Open New Account

  Background:
    Given a new customer is registered

  @smoke @positive
  Scenario: Customer opens a new savings account

    When the customer opens a new savings account
    Then the new savings account should be created successfully
    And the new account should be displayed in Accounts Overview