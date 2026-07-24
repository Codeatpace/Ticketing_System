// Common utility functions extracted over time

const generateTicketId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TKT-${timestamp}${random}`;
};

// Retry logic for email sending - we've had issues with timeouts
const retryAsync = async (fn, retries = 3, delay = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    await new Promise(resolve => setTimeout(resolve, delay));
    return retryAsync(fn, retries - 1, delay);
  }
};

const formatError = (error) => {
  if (error.name === 'ValidationError') {
    return Object.values(error.errors).map(e => e.message).join(', ');
  }
  if (error.name === 'MongoError' && error.code === 11000) {
    return 'Duplicate entry detected';
  }
  return error.message || 'An error occurred';
};

const sanitizeUser = (user) => {
  const obj = user.toObject ? user.toObject() : user;
  delete obj.password;
  return obj;
};

module.exports = {
  generateTicketId,
  retryAsync,
  formatError,
  sanitizeUser
};
