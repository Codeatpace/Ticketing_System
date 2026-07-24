# Quick Start Guide

Get the Ticket Management System running in 5 minutes.

## Prerequisites
- MongoDB running locally (or have MongoDB Atlas URI ready)
- Node.js installed
- Two terminal windows

## Step 1: Start MongoDB

If using MongoDB locally:
```bash
mongod
```

Or use MongoDB Atlas connection string in next step.

## Step 2: Start Backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/ticket_system
```

Start server:
```bash
npm start
```

You'll see: `Server running on port 5000`

## Step 3: Start Frontend (in new terminal)

```bash
cd client
npm install
npm start
```

Frontend opens at `http://localhost:3000`

## Step 4: Create Test Data

### Register a System Administrator
1. Click on login page (you should be auto-redirected)
2. Since no users exist yet, you'll need to access the register endpoint manually via API client (Postman/Insomnia) or temporarily allow registration

For quick testing, POST to `http://localhost:5000/api/auth/register`:
```json
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "password123",
  "department": "TEMP_DEPT_ID",
  "role": "System Administrator"
}
```

Actually, let's do it simpler - use the database directly:

### Quick Database Setup

Use MongoDB shell or Compass to insert initial data:

```javascript
// Insert Department
db.departments.insertOne({
  name: "IT",
  description: "Information Technology",
  isActive: true
})

// Get the department ID from above and use it below
// Save it as DEPT_ID

// Insert User (System Administrator)
db.users.insertOne({
  name: "Admin User",
  email: "admin@test.com",
  password: "$2a$10/...",  // bcrypt hash of "password123"
  department: ObjectId("DEPT_ID"),
  role: "System Administrator",
  isActive: true
})
```

For easier setup, use the API to create users:

## Step 5: Initial Setup Flow

1. **Access Admin Panel** → Dashboard → Masters
2. **Create Department** (IT, HR, Finance, etc.)
3. **Create Category** (Map to Department)
4. **Create Users** with "Ticket Resolver" role
5. **Create Sub-Categories** (Assign Resolvers here!)
6. **Create Ticket Creators** as needed

## Step 6: Test the Workflow

1. **Login as Ticket Creator**
   - Create a new ticket
   - Verify it auto-assigns to resolver from sub-category

2. **Login as Ticket Resolver**
   - View assigned tickets
   - Update status, add comments
   - Mark as resolved

3. **Login as Ticket Creator**
   - View ticket status updates
   - See comments
   - Reopen if needed

## Troubleshooting

### Backend won't start
- Check MongoDB is running: `mongosh` should connect
- Check .env has correct MONGODB_URI
- Check port 5000 is free: `lsof -i :5000`

### Frontend shows blank page
- Check backend is running: curl `http://localhost:5000/api/health`
- Clear browser cache: Ctrl+Shift+Delete
- Check browser console for errors: F12

### Can't login
- Verify users exist in MongoDB
- Check password hashing works
- Check JWT_SECRET in .env

### Email notifications not working
- That's OK for testing - just informational
- Add SMTP_HOST, SMTP_USER, SMTP_PASS to .env when ready

## Key URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API Docs: Check README.md for full endpoint list
- Health Check: `http://localhost:5000/api/health`

## Default Test Users to Create

After setting up masters, create these test users:

1. **John (Creator)**
   - Email: john@test.com
   - Role: Ticket Creator
   - Department: IT

2. **Jane (Resolver)**
   - Email: jane@test.com
   - Role: Ticket Resolver
   - Department: IT

3. **Admin (Admin)**
   - Email: admin@test.com
   - Role: System Administrator
   - Department: IT

## Next Steps

1. Create sample departments and categories
2. Create resolver users
3. Create sub-categories and assign resolvers
4. Create tickets and test workflow
5. Review complete README.md for all features

That's it! You're ready to use the system.
