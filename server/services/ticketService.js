const Ticket = require('../models/Ticket');
const SubCategory = require('../models/SubCategory');
const TicketHistory = require('../models/TicketHistory');
const { sendTicketAssignmentEmail, sendStatusUpdateEmail } = require('./notificationService');
const { retryAsync } = require('../utils/helpers');

// TODO: Switch to MongoDB counter collection for better concurrency
// Current approach works but might have race conditions under heavy load
const generateTicketNumber = async () => {
  const lastTicket = await Ticket.findOne().sort({ _id: -1 });
  const num = lastTicket ? parseInt(lastTicket.ticketNumber.split('-')[1]) + 1 : 1001;
  return `TKT-${num}`;
};

const createTicket = async (ticketData, creator, creatorDetails) => {
  try {
    // Validate sub-category and get assigned resolver
    const subCategory = await SubCategory.findById(ticketData.subCategory).populate('assignedResolver');
    if (!subCategory) {
      throw new Error('Sub-category not found');
    }
    if (!subCategory.assignedResolver) {
      throw new Error('No resolver assigned to this sub-category');
    }

    const ticketNumber = await generateTicketNumber();

    const ticket = new Ticket({
      ticketNumber,
      creator,
      department: ticketData.department,
      category: ticketData.category,
      subCategory: ticketData.subCategory,
      assignedTo: subCategory.assignedResolver._id,
      subject: ticketData.subject,
      description: ticketData.description,
      priority: ticketData.priority || 'Medium',
      attachments: ticketData.attachments || []
    });

    await ticket.save();
    console.log(`Ticket created: ${ticketNumber} assigned to ${subCategory.assignedResolver.email}`);

    // Create history entries
    await TicketHistory.create({
      ticket: ticket._id,
      action: 'Created',
      changedBy: creator,
      description: `Ticket created by ${creatorDetails.name}`
    });

    await TicketHistory.create({
      ticket: ticket._id,
      action: 'Assigned',
      changedBy: creator,
      changes: {
        field: 'assignedTo',
        oldValue: 'Unassigned',
        newValue: subCategory.assignedResolver._id.toString()
      },
      description: `Auto-assigned to ${subCategory.assignedResolver.name}`
    });

    // Send notification (async - don't wait for it)
    sendTicketAssignmentEmail(subCategory.assignedResolver, ticket, {
      creatorName: creatorDetails.name
    }).catch(err => console.error('Failed to send email:', err));

    return ticket;
  } catch (error) {
    console.error('Error creating ticket:', error);
    throw error;
  }
};

const updateTicketStatus = async (ticketId, newStatus, userId, userDetails) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      ticketId,
      { status: newStatus },
      { new: true }
    );

    await TicketHistory.create({
      ticket: ticketId,
      action: 'Status Changed',
      changedBy: userId,
      changes: {
        field: 'status',
        oldValue: 'previous status',
        newValue: newStatus
      },
      description: `Status updated to ${newStatus} by ${userDetails.name}`
    });

    if (newStatus === 'Resolved') {
      ticket.resolvedAt = new Date();
      await ticket.save();
    }

    if (newStatus === 'Closed') {
      ticket.closedAt = new Date();
      await ticket.save();
    }

    return ticket;
  } catch (error) {
    throw error;
  }
};

const addComment = async (ticketId, comment, authorId, attachments = []) => {
  try {
    const TicketComment = require('../models/TicketComment');
    const newComment = await TicketComment.create({
      ticket: ticketId,
      author: authorId,
      comment,
      attachments
    });

    await TicketHistory.create({
      ticket: ticketId,
      action: 'Comment Added',
      changedBy: authorId,
      description: 'New comment added'
    });

    return newComment;
  } catch (error) {
    throw error;
  }
};

const getTicketHistory = async (ticketId) => {
  try {
    const history = await TicketHistory.find({ ticket: ticketId })
      .populate('changedBy', 'name email')
      .sort({ timestamp: -1 });
    return history;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createTicket,
  updateTicketStatus,
  addComment,
  getTicketHistory,
  generateTicketNumber
};
