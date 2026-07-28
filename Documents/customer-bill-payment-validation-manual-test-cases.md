# Manual Test Cases: Customer Bill Payment Validation

## Test Case 1: Customer pays a bill successfully and sees confirmation

- Test Case ID: `TC_BILLPAY_001`
- Objective: Verify that a newly registered customer can submit a bill payment and receive a success confirmation.
- Related Automation: `tests/customer-bill-payment-validation.spec.js`
- Priority: High
- Type: Positive

### Preconditions

- The ParaBank site is available at `https://parabank.parasoft.com/parabank/index.htm`.
- The tester can create a new customer account.
- At least one customer account is available after registration to use as the source account.

### Test Data

- First Name: `John`
- Last Name: `Smith`
- Address: `10 George Street`
- City: `Sydney`
- State: `NSW`
- Zip Code: `2000`
- Phone Number: `0412345678`
- SSN: Any unique 9-digit value
- Username: Any unique value
- Password: `Test12345`
- Payee Name: `Sydney Electricity`
- Payee Street: `25 Market Street`
- Payee City: `Sydney`
- Payee State: `NSW`
- Payee Zip Code: `2000`
- Payee Phone Number: `0299999999`
- Payee Account Number: `12345678`
- Verify Account: `12345678`
- Amount: `35`

### Steps

1. Open `https://parabank.parasoft.com/parabank/index.htm`.
2. Click `Register`.
3. Fill in the registration form with valid customer details and a unique username.
4. Click `Register` to create the customer.
5. Verify the page shows the account creation success message.
6. Click `Accounts Overview`.
7. Verify the accounts table is displayed.
8. Note the first available account number from the accounts table.
9. Click `Bill Pay`.
10. Verify the `Bill Payment Service` page is displayed.
11. Fill in the payee name, address, city, state, zip code, phone number, account number, verify account, and amount fields with valid data.
12. Select the previously noted source account in the `From account` dropdown.
13. Click `Send Payment`.

### Expected Results

1. Customer registration completes successfully.
2. The application displays a success message confirming the account was created.
3. The `Accounts Overview` page opens and shows at least one account.
4. The `Bill Payment Service` page opens successfully.
5. The bill payment is submitted without validation or system errors.
6. A confirmation message containing `Bill Payment Complete` is displayed.
7. The confirmation section includes text indicating the bill payment to the payee was successful.

### Postconditions

- A bill payment record has been submitted for the selected customer account.
