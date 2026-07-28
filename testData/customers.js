const customer = {
  firstName: 'John',
  lastName: 'Smith',
  street: '10 George Street',
  city: 'Sydney',
  state: 'NSW',
  zipCode: '2000',
  phoneNumber: '0412345678',
  password: 'Test12345'
};

function createUsername(prefix = 'qauser') {
  return `${prefix}${Date.now()}`;
}

module.exports = { customer, createUsername };
