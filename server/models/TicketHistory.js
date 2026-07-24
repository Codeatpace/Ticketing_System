const mongoose = require('mongoose');

const ticketHistorySchema = new mongoose.Schema({
  ticket: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket',
    required: true
  },
  action: {
    type: String,
    enum: ['Created', 'Assigned', 'Status Changed', 'Comment Added', 'Reopened', 'Resolved', 'Closed'],
    required: true
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  changes: {
    field: String,
    oldValue: String,
    newValue: String
  },
  description: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TicketHistory', ticketHistorySchema);
