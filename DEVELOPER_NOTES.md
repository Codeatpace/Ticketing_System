# Developer Notes

Quick reference and known issues/TODO items.

## Development Setup

```bash
# Terminal 1 - Backend
cd server
npm install
npm run seed  # First time only
npm start     # or npm run dev for auto-reload with nodemon

# Terminal 2 - Frontend
cd client
npm install
npm start
```

## Current Issues & TODOs

### High Priority
- [ ] Counter collection for ticket ID generation - current approach may race under load
- [ ] File upload implementation for ticket attachments
- [ ] Implement proper email queue (currently sync, can block requests)
- [ ] Add request validation with express-validator

### Medium Priority
- [ ] Add unit tests
- [ ] Add integration tests
- [ ] Implement email retry logic with exponential backoff
- [ ] Add logging service (currently console.log)
- [ ] Database connection pooling optimization

### Low Priority
- [ ] Add advanced search filters
- [ ] Add SLA tracking
- [ ] Add analytics dashboard
- [ ] Implement soft delete for audit compliance
- [ ] Add API rate limiting

## Known Quirks

### Email Notifications
- Emails send asynchronously (don't block the request)
- If SMTP not configured, errors are logged but don't fail the request
- Test with Mailtrap or Gmail's app passwords (not your regular password)

### MongoDB
- Currently using default connection pooling
- Under high load (1000+ concurrent users), may need to increase pool size
- Indexes are created automatically by Mongoose

### Frontend
- Token stored in localStorage (okay for dev, use secure cookies for production)
- No refresh token implementation yet (token expires in 24h)
- CORS enabled for all origins (restrict in production)

## Database Schema Notes

### Ticket Status Flow
```
Open → In Progress → Resolved → Closed
  ↓       ↓              ↓
  └────────────────────┘ (Can reopen)
```

### Important Fields to Remember
- `SubCategory.assignedResolver` - This is the key field for auto-assignment
- `Ticket.assignedTo` - Gets populated from SubCategory.assignedResolver
- `TicketHistory` - Always query with `ticket` field for filtering

## Common Commands

```bash
# Backend
npm start              # Start server
npm run dev           # Dev mode with auto-reload
npm run seed          # Reset DB with sample data

# Frontend
npm start             # Dev server with hot reload
npm run build         # Production build

# Database
# mongosh to connect to local MongoDB
# db.tickets.find().sort({_id: -1}).limit(5) to see recent tickets
```

## Debugging Tips

### Backend
```javascript
// Add these in server.js for verbose logging
app.use((req, res, next) => {
  console.log('Body:', req.body);
  next();
});

// Check MongoDB connection
console.log(mongoose.connection.readyState); // 1 = connected
```

### Frontend
```javascript
// In browser console
localStorage.getItem('token')     // Check token
localStorage.getItem('user')      // Check user data
// Network tab to see API calls
```

## Testing Credentials

After running `npm run seed` in backend:

| Email | Password | Role |
|-------|----------|------|
| admin@test.com | password123 | System Administrator |
| creator1@test.com | password123 | Ticket Creator |
| resolver1@test.com | password123 | Ticket Resolver |

## Performance Notes

### Current Bottlenecks
- Ticket list queries don't have pagination (fine for <5000 tickets)
- No caching of master data (should cache departments/categories)
- History queries fetch all records (should add limit/pagination)

### Optimization Ideas
- Add Redis for session/token caching
- Implement API response caching
- Add database query optimization with proper indexing
- Lazy load comments and history in ticket detail

## Deployment Notes

Before deploying to production:
1. Set `JWT_SECRET` to a strong random value
2. Configure SMTP with production email service
3. Set `NODE_ENV=production`
4. Use MongoDB Atlas or managed database
5. Enable HTTPS only
6. Restrict CORS origins
7. Add rate limiting
8. Set up proper logging/monitoring

## Git Workflow

```bash
# Feature branch
git checkout -b feature/something

# After development
git add .
git commit -m "Add something: description"
git push origin feature/something

# Create PR for review before merging to main
```

## External Dependencies to Monitor

- `mongoose` - Database ORM
- `jsonwebtoken` - Auth tokens
- `express` - Web framework
- `react` - Frontend framework
- `axios` - HTTP client

Check for security updates regularly:
```bash
npm audit
npm audit fix
```

## Notes for Next Developer

- Ticket assignment is completely driven by SubCategory master
- No hardcoded resolver assignments in code
- All timestamps use server time (ISO string)
- Passwords are hashed with bcryptjs (10 rounds)
- API uses JWT Bearer tokens in Authorization header

If you're picking this up:
1. Read PROJECT_STRUCTURE.md first
2. Run `npm run seed` to get test data
3. Check console output for helpful logs
4. Main business logic is in `/services` folder
5. Component structure mirrors the UI workflow
