import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ticketAPI } from '../services/api';
import '../styles/detail.css';

function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [history, setHistory] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [resolution, setResolution] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchTicketDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ticketAPI.getTicketById(id);
      setTicket(response.data.ticket);
      setComments(response.data.comments);
      setHistory(response.data.history);
      setNewStatus(response.data.ticket.status);
      setResolution(response.data.ticket.resolution || '');
    } catch (err) {
      setError('Failed to fetch ticket details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    fetchTicketDetails();
  }, [fetchTicketDetails]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await ticketAPI.addComment(id, { comment: newComment });
      setNewComment('');
      fetchTicketDetails();
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  const handleStatusUpdate = async () => {
    try {
      await ticketAPI.updateStatus(id, { status: newStatus });
      fetchTicketDetails();
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleResolutionUpdate = async () => {
    try {
      await ticketAPI.updateResolution(id, { resolution });
      fetchTicketDetails();
      alert('Resolution updated successfully');
    } catch (err) {
      setError('Failed to update resolution');
    }
  };

  const handleReopenTicket = async () => {
    if (!window.confirm('Are you sure you want to reopen this ticket?')) return;

    try {
      await ticketAPI.reopenTicket(id);
      fetchTicketDetails();
      alert('Ticket reopened successfully');
    } catch (err) {
      setError('Failed to reopen ticket');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!ticket) return <div className="error">Ticket not found</div>;

  const isResolver = user?.role === 'Ticket Resolver' || user?.role === 'System Administrator';
  const isCreator = user?.id === ticket.creator._id || user?.role === 'System Administrator';

  return (
    <div className="detail-container">
      <button onClick={() => navigate(-1)} className="btn-back">← Back</button>

      <div className="detail-header">
        <div>
          <h2>{ticket.ticketNumber} - {ticket.subject}</h2>
          <div className="detail-meta">
            <span className="status-badge" style={{ backgroundColor: '#ff9800' }}>
              {ticket.status}
            </span>
            <span className="priority-badge">{ticket.priority}</span>
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="detail-grid">
        <div className="detail-main">
          <div className="section">
            <h3>Description</h3>
            <p className="description">{ticket.description}</p>
          </div>

          <div className="section">
            <h3>Details</h3>
            <div className="detail-info">
              <div className="info-row">
                <label>Department:</label>
                <span>{ticket.department?.name}</span>
              </div>
              <div className="info-row">
                <label>Category:</label>
                <span>{ticket.category?.name}</span>
              </div>
              <div className="info-row">
                <label>Sub-Category:</label>
                <span>{ticket.subCategory?.name}</span>
              </div>
              <div className="info-row">
                <label>Created By:</label>
                <span>{ticket.creator?.name}</span>
              </div>
              <div className="info-row">
                <label>Assigned To:</label>
                <span>{ticket.assignedTo?.name}</span>
              </div>
              <div className="info-row">
                <label>Created On:</label>
                <span>{new Date(ticket.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {isResolver && (
            <div className="section">
              <h3>Update Status</h3>
              <div className="form-group">
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
                <button onClick={handleStatusUpdate} className="btn-primary">
                  Update Status
                </button>
              </div>
            </div>
          )}

          {isResolver && (
            <div className="section">
              <h3>Resolution Notes</h3>
              <textarea
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                rows="4"
                placeholder="Add resolution details here..."
              ></textarea>
              <button onClick={handleResolutionUpdate} className="btn-primary">
                Save Resolution
              </button>
            </div>
          )}

          {isCreator && ticket.status === 'Resolved' && (
            <div className="section">
              <button onClick={handleReopenTicket} className="btn-secondary">
                Reopen Ticket
              </button>
            </div>
          )}

          <div className="section">
            <h3>Comments & Updates</h3>
            <div className="comments-section">
              <div className="comments-list">
                {comments.length === 0 ? (
                  <p className="empty">No comments yet</p>
                ) : (
                  comments.map(comment => (
                    <div key={comment._id} className="comment">
                      <div className="comment-header">
                        <strong>{comment.author?.name}</strong>
                        <span className="comment-time">
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="comment-body">{comment.comment}</div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleAddComment} className="add-comment">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows="3"
                ></textarea>
                <button type="submit" className="btn-primary">
                  Post Comment
                </button>
              </form>
            </div>
          </div>

          <div className="section">
            <h3>Audit Trail</h3>
            <div className="history-list">
              {history.map((item, idx) => (
                <div key={idx} className="history-item">
                  <span className="history-action">{item.action}</span>
                  <span className="history-by">{item.changedBy?.name}</span>
                  <span className="history-time">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TicketDetail;
