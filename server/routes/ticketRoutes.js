const express = require('express');
const ticketController = require('../controllers/ticketController');
const { authMiddleware, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

// Ticket Management
router.post('/', authorize('Ticket Creator', 'System Administrator'), ticketController.createNewTicket);
router.get('/', ticketController.getTickets);
router.get('/:id', ticketController.getTicketById);

// Status Updates (for resolvers)
router.put('/:id/status', authorize('Ticket Resolver', 'System Administrator'), ticketController.updateStatus);

// Resolution Notes
router.put('/:id/resolution', authorize('Ticket Resolver', 'System Administrator'), ticketController.updateResolution);

// Comments
router.post('/:id/comments', ticketController.addTicketComment);

// Reopen Ticket (for creators)
router.put('/:id/reopen', authorize('Ticket Creator', 'System Administrator'), ticketController.reopenTicket);

module.exports = router;
