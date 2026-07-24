import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ticketAPI } from '../services/api';
import '../styles/list.css';

function TicketList({ title, role }) {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      const params = { role };
      if (filter) params.status = filter;
      const response = await ticketAPI.getTickets(params);
      setTickets(response.data);
    } catch (err) {
      setError('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  }, [role, filter]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const getStatusColor = (status) => {
    const colors = {
      'Open': '#ff9800',
      'In Progress': '#2196f3',
      'On Hold': '#f44336',
      'Resolved': '#4caf50',
      'Closed': '#9e9e9e'
    };
    return colors[status] || '#999';
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>{title}</h2>
        {role === 'Ticket Creator' && (
          <button className="btn-primary" onClick={() => navigate('/tickets/create')}>
            + New Ticket
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filter-section">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="On Hold">On Hold</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {tickets.length === 0 ? (
        <div className="empty-state">No tickets found</div>
      ) : (
        <div className="table-container">
          <table className="tickets-table">
            <thead>
              <tr>
                <th>Ticket #</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(ticket => (
                <tr key={ticket._id}>
                  <td className="ticket-number">{ticket.ticketNumber}</td>
                  <td>{ticket.subject}</td>
                  <td>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(ticket.status) }}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td>{ticket.priority}</td>
                  <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn-view"
                      onClick={() => navigate(`/tickets/${ticket._id}`)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TicketList;
