Feature: Customer Registration using Data Table
Background: 
Given the user is on the registration page
  Scenario: Register customer using data table


    When the user enters customer details

      | Field      | Value            |
      | First Name | John             |
      | Last Name  | Smith            |
      | Street     | 10 George Street |
      | City       | Sydney           |
      | State      | NSW              |
      | Zip Code   | 2000             |
      | Phone      | 0412345678       |
      | Password   | Test12345        |

    Then the registration should be successful