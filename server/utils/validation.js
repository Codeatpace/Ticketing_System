// Input validation utilities
// Keep these lightweight - full validation should use express-validator in future

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validatePassword = (password) => {
  // At least 6 chars - make it stricter in production
  return password && password.length >= 6;
};

const validateTicketCreation = (data) => {
  const errors = [];

  if (!data.department) errors.push('Department is required');
  if (!data.category) errors.push('Category is required');
  if (!data.subCategory) errors.push('Sub-category is required');
  if (!data.subject || data.subject.trim().length === 0) errors.push('Subject is required');
  if (!data.description || data.description.trim().length === 0) errors.push('Description is required');

  // Validate priority if provided
  if (data.priority && !['Low', 'Medium', 'High', 'Critical'].includes(data.priority)) {
    errors.push('Invalid priority');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

const validateUserCreation = (data) => {
  const errors = [];

  if (!data.name || data.name.trim().length === 0) errors.push('Name is required');
  if (!data.email) errors.push('Email is required');
  else if (!validateEmail(data.email)) errors.push('Invalid email format');

  if (!data.password) errors.push('Password is required');
  else if (!validatePassword(data.password)) errors.push('Password must be at least 6 characters');

  if (!data.department) errors.push('Department is required');
  if (!data.role) errors.push('Role is required');

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateEmail,
  validatePassword,
  validateTicketCreation,
  validateUserCreation
};
