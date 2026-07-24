// Application constants and configuration

const TICKET_STATUS = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  ON_HOLD: 'On Hold',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed'
};

const TICKET_PRIORITY = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical'
};

const USER_ROLES = {
  CREATOR: 'Ticket Creator',
  RESOLVER: 'Ticket Resolver',
  MANAGER: 'Department Manager',
  ADMIN: 'System Administrator'
};

const TICKET_HISTORY_ACTIONS = {
  CREATED: 'Created',
  ASSIGNED: 'Assigned',
  STATUS_CHANGED: 'Status Changed',
  COMMENT_ADDED: 'Comment Added',
  REOPENED: 'Reopened',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed'
};

// Email configuration
const EMAIL_CONFIG = {
  // TODO: Move to .env if needed to be customizable
  FROM: process.env.EMAIL_FROM || 'noreply@ticketsystem.com',
  SUBJECTS: {
    TICKET_ASSIGNED: 'New Ticket Assigned',
    STATUS_UPDATE: 'Ticket Status Updated'
  }
};

// Pagination defaults
const PAGINATION = {
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
  DEFAULT_PAGE: 1
};

// Token configuration
const TOKEN_CONFIG = {
  EXPIRY: process.env.JWT_EXPIRE || '24h',
  ALGORITHM: 'HS256'
};

module.exports = {
  TICKET_STATUS,
  TICKET_PRIORITY,
  USER_ROLES,
  TICKET_HISTORY_ACTIONS,
  EMAIL_CONFIG,
  PAGINATION,
  TOKEN_CONFIG
};
