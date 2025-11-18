import { PHONE_REGEX, EMAIL_REGEX, PIN_CODE_REGEX } from './constants';

export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required';
  if (!PHONE_REGEX.test(phone)) return 'Invalid phone number';
  return '';
};

export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  if (!EMAIL_REGEX.test(email)) return 'Invalid email address';
  return '';
};

export const validatePinCode = (pinCode) => {
  if (!pinCode) return 'PIN code is required';
  if (!PIN_CODE_REGEX.test(pinCode)) return 'Invalid PIN code';
  return '';
};

export const validateRequired = (value, fieldName) => {
  if (!value || value.trim() === '') {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateForm = (formData, rules) => {
  const errors = {};
  Object.keys(rules).forEach((field) => {
    const error = rules[field](formData[field]);
    if (error) errors[field] = error;
  });
  return errors;
};
