const transferData = {
  amount: 50,
  transactionAmount: '25'
};

const billPaymentData = {
  amount: 35,
  payeeName: 'Sydney Electricity',
  street: '25 Market Street',
  city: 'Sydney',
  state: 'NSW',
  zipCode: '2000',
  phoneNumber: '0299999999',
  accountNumber: '12345678'
};

const invalidTransferAmounts = ['0', '-10', 'abc'];

module.exports = {
  transferData,
  billPaymentData,
  invalidTransferAmounts
};
