@transfer
Feature: Transfer Funds

  Background:
    Given a new customer is registered

  @smoke @positive
  Scenario: Customer transfers funds between two accounts

    Given the customer has two bank accounts
    When the customer transfers funds between the accounts
    Then the transfer should be completed successfully
    And the account balances should be updated correctly