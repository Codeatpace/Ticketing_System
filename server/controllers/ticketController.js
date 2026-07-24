const Ticket = require('../models/Ticket');
const TicketComment = require('../models/TicketComment');
const User = require('../models/User');
const { createTicket, updateTicketStatus, addComment, getTicketHistory } = require('../services/ticketService');
const { formatError } = require('../utils/helpers');

const createNewTicket = async (req, res) => {
  try {
    const { department, category, subCategory, subject, description, priority, attachments } = req.body;
    const userId = req.user.id;

    // Validate required fields
    if (!department || !category || !subCategory || !subject || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    const ticket = await createTicket(
      { department, category, subCategory, subject, description, priority, attachments },
      userId,
      { name: user.name, email: user.email }
    );

    res.status(201).json(ticket);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(400).json({ error: formatError(error) });
  }
};

const getTickets = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status, role } = req.query;

    let query = {};
    if (role === 'Ticket Creator') {
      query.creator = userId;
    } else if (role === 'Ticket Resolver') {
      query.assignedTo = userId;
    }
    if (status) query.status = status;

    const tickets = await Ticket.find(query)
      .populate('creator', 'name email')
      .populate('assignedTo', 'name email')
      .populate('department', 'name')
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findById(id)
      .populate('creator', 'name email')
      .populate('assignedTo', 'name email')
      .populate('department', 'name')
      .populate('category', 'name')
      .populate('subCategory', 'name');

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const comments = await TicketComment.find({ ticket: id })
      .populate('author', 'name email role')
      .sort({ createdAt: -1 });

    const history = await getTicketHistory(id);

    res.json({
      ticket,
      comments,
      history
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    const ticket = await updateTicketStatus(id, status, userId, { name: user.name });

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addTicketComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment, attachments } = req.body;
    const userId = req.user.id;

    const newComment = await addComment(id, comment, userId, attachments || []);
    await newComment.populate('author', 'name email role');

    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateResolution = async (req, res) => {
  try {
    const { id } = req.params;
    const { resolution } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { resolution },
      { new: true }
    );

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const reopenTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { status: 'Open', resolvedAt: null },
      { new: true }
    );
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createNewTicket,
  getTickets,
  getTicketById,
  updateStatus,
  addTicketComment,
  updateResolution,
  reopenTicket
};
