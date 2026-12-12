export const credentials = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
} as const;

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    totalWithTax: '$32.39',
  },
} as const;

export const customer = {
  firstName: 'Test',
  lastName: 'User',
  postalCode: '12345',
} as const;

export const loginErrors = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
} as const;

export const checkoutValidationCases = [
  {
    field: 'first name',
    firstName: '',
    lastName: customer.lastName,
    postalCode: customer.postalCode,
    error: 'Error: First Name is required',
  },
  {
    field: 'last name',
    firstName: customer.firstName,
    lastName: '',
    postalCode: customer.postalCode,
    error: 'Error: Last Name is required',
  },
  {
    field: 'postal code',
    firstName: customer.firstName,
    lastName: customer.lastName,
    postalCode: '',
    error: 'Error: Postal Code is required',
  },
] as const;
