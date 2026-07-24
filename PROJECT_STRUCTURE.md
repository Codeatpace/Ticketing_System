# Project Structure

## Directory Layout

```
Ticket_assignment/
│
├── server/                          # Node.js/Express Backend
│   ├── models/
│   │   ├── User.js                 # User schema with password hashing
│   │   ├── Department.js           # Department schema
│   │   ├── Category.js             # Category schema
│   │   ├── SubCategory.js          # SubCategory with assigned resolver
│   │   ├── Ticket.js               # Main ticket schema
│   │   ├── TicketComment.js        # Comments/notes on tickets
│   │   └── TicketHistory.js        # Audit trail
│   │
│   ├── controllers/
│   │   ├── authController.js       # Login, register, profile
│   │   ├── masterController.js     # Master data CRUD
│   │   └── ticketController.js     # Ticket operations
│   │
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth endpoints
│   │   ├── masterRoutes.js         # /api/master endpoints
│   │   └── ticketRoutes.js         # /api/tickets endpoints
│   │
│   ├── services/
│   │   ├── notificationService.js  # Email notifications
│   │   └── ticketService.js        # Ticket business logic
│   │
│   ├── middleware/
│   │   └── auth.js                 # JWT authentication & authorization
│   │
│   ├── config/
│   │   └── database.js             # MongoDB connection
│   │
│   ├── seeds/
│   │   └── seedData.js             # Sample data for testing
│   │
│   ├── server.js                   # Main application file
│   ├── package.json                # Dependencies
│   ├── .env.example                # Environment variables template
│   └── .gitignore
│
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html              # HTML entry point
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js            # Login page
│   │   │   ├── Dashboard.js        # Main dashboard with navigation
│   │   │   ├── CreateTicket.js     # Create new ticket form
│   │   │   ├── TicketList.js       # List tickets (filtered by role)
│   │   │   ├── TicketDetail.js     # View & update ticket
│   │   │   └── admin/
│   │   │       ├── DepartmentMaster.js
│   │   │       ├── CategoryMaster.js
│   │   │       ├── SubCategoryMaster.js
│   │   │       └── UserMaster.js
│   │   │
│   │   ├── services/
│   │   │   └── api.js              # Axios API client
│   │   │
│   │   ├── styles/
│   │   │   ├── auth.css            # Login page styles
│   │   │   ├── dashboard.css       # Dashboard styles
│   │   │   ├── form.css            # Form styles
│   │   │   ├── list.css            # List styles
│   │   │   ├── detail.css          # Detail page styles
│   │   │   └── admin.css           # Admin pages styles
│   │   │
│   │   ├── App.js                  # Main app with routing
│   │   ├── App.css                 # Global styles
│   │   ├── index.js                # React entry point
│   │   └── index.css               # Global CSS
│   │
│   ├── .env.example                # Environment variables template
│   ├── package.json                # Dependencies
│   └── .gitignore
│
├── README.md                        # Full documentation
├── QUICKSTART.md                    # Quick start guide
├── PROJECT_STRUCTURE.md             # This file
├── .gitignore                       # Git ignore rules
└── Architecture notes below
```

## Database Collections (MongoDB)

```
ticket_system
├── users                  # System users with roles
├── departments            # Organization departments
├── categories             # Ticket categories per department
├── subcategories          # Leaf categories with assigned resolvers
├── tickets                # Main ticket records
├── ticketcomments         # Comments and notes on tickets
└── tickethistories        # Audit trail entries
```

## API Endpoint Structure

```
/api
├── /auth
│   ├── POST   /register         # Register new user
│   ├── POST   /login            # User login
│   └── GET    /profile          # Get current user profile
│
├── /master
│   ├── /departments
│   │   ├── GET    /             # List all departments
│   │   ├── POST   /             # Create department
│   │   ├── PUT    /:id          # Update department
│   │   └── DELETE /:id          # Delete department
│   │
│   ├── /categories
│   │   ├── GET    /             # List categories (filters by dept)
│   │   ├── POST   /             # Create category
│   │   ├── PUT    /:id          # Update category
│   │   └── DELETE /:id          # Delete category
│   │
│   ├── /subcategories
│   │   ├── GET    /             # List sub-categories (filters by cat)
│   │   ├── POST   /             # Create sub-category
│   │   ├── PUT    /:id          # Update sub-category & resolver
│   │   └── DELETE /:id          # Delete sub-category
│   │
│   └── /users
│       ├── GET    /             # List users (filters by role/dept)
│       ├── POST   /             # Create user
│       ├── PUT    /:id          # Update user
│       └── DELETE /:id          # Delete/deactivate user
│
└── /tickets
    ├── POST   /                 # Create ticket
    ├── GET    /                 # List tickets (filtered by role)
    ├── GET    /:id              # Get ticket with comments & history
    ├── PUT    /:id/status       # Update ticket status
    ├── PUT    /:id/resolution   # Add resolution notes
    ├── POST   /:id/comments     # Add comment
    └── PUT    /:id/reopen       # Reopen resolved ticket
```

## Frontend Routes

```
/                          → Redirect to /dashboard
/login                     → Login page
/dashboard                 → Main dashboard with navigation

/tickets/create            → Create new ticket
/my-tickets               → Tickets created by current user
/assigned-tickets         → Tickets assigned to current user
/tickets/:id              → Ticket detail view

/admin/departments        → Department management (Admin only)
/admin/categories         → Category management (Admin only)
/admin/subcategories      → Sub-category & resolver management
/admin/users              → User management (Admin only)
```

## Key Features Implementation

### 1. Auto-Assignment Logic
- Located in: `server/services/ticketService.js` → `createTicket()`
- Process:
  1. Gets sub-category by ID
  2. Finds assigned resolver from sub-category.assignedResolver
  3. Auto-assigns ticket to that resolver
  4. Creates history entry for assignment

### 2. Audit Trail
- Located in: `server/models/TicketHistory.js`
- Tracked Events:
  - Ticket creation
  - Status changes
  - Assignments
  - Comments
  - Reopening

### 3. Role-Based Access Control
- Located in: `server/middleware/auth.js`
- Roles:
  - **Ticket Creator**: Can create & view own tickets
  - **Ticket Resolver**: Can view & resolve assigned tickets
  - **Department Manager**: Can manage department users
  - **System Administrator**: Full system access

### 4. Email Notifications
- Located in: `server/services/notificationService.js`
- Events:
  - Ticket assignment notification (sent to resolver)
  - Status update notification (sent to creator)
- Config: `.env` (SMTP settings)

### 5. Sub-Category Assignment
- Located in: `server/models/SubCategory.js`
- Field: `assignedResolver` (references User)
- Update: Done via `/api/master/subcategories/:id` PUT endpoint
- No code changes needed to reassign

## Technology Stack

### Backend
- **Framework**: Express.js 4.18.2
- **Database**: MongoDB 7.0.0 (via Mongoose)
- **Authentication**: JWT (jsonwebtoken 9.0.0)
- **Password Security**: bcryptjs 2.4.3
- **Email**: Nodemailer 6.9.1
- **Dev Tool**: Nodemon 2.0.20

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router 6.8.0
- **HTTP Client**: Axios 1.3.0
- **Build Tool**: react-scripts 5.0.1

### Database
- **MongoDB** with Mongoose ODM
- Collections: 7 (users, departments, categories, subcategories, tickets, ticketcomments, tickethistories)

## Environment Configuration

### Backend .env Variables
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticket_system
JWT_SECRET=your-secret-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password
EMAIL_FROM=tickets@system.com
```

### Frontend .env Variables
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Installation & Running

### Backend
```bash
cd server
npm install
cp .env.example .env
npm run seed        # Populate sample data
npm start          # Start server on port 5000
```

### Frontend
```bash
cd client
npm install
npm start          # Opens browser on port 3000
```

## Data Flow

### Creating a Ticket
```
User fills form (Dept → Cat → SubCat → Subject → Desc)
  ↓
Frontend POST /api/tickets
  ↓
Backend createTicket() service
  ↓
Fetch SubCategory → Get assignedResolver
  ↓
Create Ticket with auto-assigned resolver
  ↓
Create TicketHistory entry
  ↓
Send email notification to resolver
  ↓
Return ticket to frontend
```

### Resolving a Ticket
```
Resolver views ticket details
  ↓
Updates status & adds resolution notes
  ↓
Frontend PUT /api/tickets/:id/status
  ↓
Backend updateTicketStatus() service
  ↓
Update ticket, create history entry
  ↓
Return updated ticket
```

### Reopening Ticket
```
Creator clicks reopen on resolved ticket
  ↓
Frontend PUT /api/tickets/:id/reopen
  ↓
Backend sets status to "Open", clears resolvedAt
  ↓
Return updated ticket
```

## File Size Summary

- Backend Models: ~3.2 KB
- Backend Controllers: ~8.5 KB
- Backend Routes: ~2.5 KB
- Backend Services: ~5.2 KB
- Frontend Components: ~22 KB
- Frontend Styles: ~8.5 KB
- Frontend Services: ~2.8 KB
- Documentation: ~12 KB

**Total: ~64 KB (clean, production-ready code)**

## Notes

- All code follows RESTful API standards
- Authentication via JWT with Bearer tokens
- Passwords hashed with bcrypt (10 salt rounds)
- MongoDB indexes on frequently queried fields
- Error handling on all endpoints
- Input validation on critical endpoints
- CORS enabled for frontend-backend communication
- Middleware for authentication and authorization
