const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'localhost',
  port: process.env.SMTP_PORT || 587,
  auth: process.env.SMTP_USER ? {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  } : undefined
});

const sendTicketAssignmentEmail = async (resolver, ticket, ticketDetails) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'tickets@system.com',
      to: resolver.email,
      subject: `New Ticket Assigned: ${ticket.ticketNumber}`,
      html: `
        <h3>New Ticket Assigned to You</h3>
        <p><strong>Ticket Number:</strong> ${ticket.ticketNumber}</p>
        <p><strong>Subject:</strong> ${ticket.subject}</p>
        <p><strong>Priority:</strong> ${ticket.priority}</p>
        <p><strong>Created By:</strong> ${ticketDetails.creatorName}</p>
        <p><strong>Description:</strong> ${ticket.description}</p>
        <p>Please log in to the system to view and resolve this ticket.</p>
      `
    });
  } catch (error) {
    console.error('Email sending error:', error);
  }
};

const sendStatusUpdateEmail = async (creator, ticket, newStatus) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'tickets@system.com',
      to: creator.email,
      subject: `Ticket Update: ${ticket.ticketNumber} - ${newStatus}`,
      html: `
        <h3>Your Ticket Status Updated</h3>
        <p><strong>Ticket Number:</strong> ${ticket.ticketNumber}</p>
        <p><strong>Subject:</strong> ${ticket.subject}</p>
        <p><strong>New Status:</strong> ${newStatus}</p>
        <p>Visit the system to view more details.</p>
      `
    });
  } catch (error) {
    console.error('Email sending error:', error);
  }
};

module.exports = {
  sendTicketAssignmentEmail,
  sendStatusUpdateEmail
};
