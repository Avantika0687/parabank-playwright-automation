@billPayment
Feature: Bill Payment

  Background:
    Given a new customer is registered

  @smoke @positive
  Scenario: Customer pays a bill successfully

    Given the customer has an account
    When the customer pays a bill
    Then the bill payment should be completed successfully