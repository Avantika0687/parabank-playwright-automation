const { customer, createUsername } = require('./customers');
const { baseUrl } = require('./urls');
const { transferData, billPaymentData, invalidTransferAmounts } = require('./payments');

module.exports = {
  customer,
  createUsername,
  baseUrl,
  transferData,
  billPaymentData,
  invalidTransferAmounts
};