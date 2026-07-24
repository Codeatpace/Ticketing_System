# Ticket Management System

A full-stack ticketing system for managing internal IT support requests, HR processes, and general issue tracking. Built with React (frontend), Node.js/Express (backend), and MongoDB (database).

**Status**: ✅ Ready for development use

## Features

### Master Setup
- **Department Master**: Manage all departments
- **Category Master**: Categories mapped to departments
- **Sub-Category Master**: Sub-categories with assigned resolvers
- **User Master**: User management with roles and departments

### Ticket Workflow
- **Create Tickets**: Authorized users can create tickets with department/category/sub-category selection
- **Auto-Assignment**: Tickets automatically assigned to resolvers based on sub-category
- **Status Management**: Open, In Progress, On Hold, Resolved, Closed
- **Comments & Notes**: Add comments and resolution notes
- **Ticket History**: Complete audit trail with timestamps
- **Email Notifications**: Automatic notifications to assigned resolvers
- **Reopen Tickets**: Creators can reopen resolved tickets

### User Roles
- **Ticket Creator**: Create and track tickets
- **Ticket Resolver**: Resolve assigned tickets
- **Department Manager**: Manage department users
- **System Administrator**: Full system access including master data management

## Project Structure

```
Ticket_assignment/
├── server/
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Request handlers
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── middleware/      # Auth & other middleware
│   ├── config/          # Database configuration
│   ├── server.js        # Main server file
│   └── package.json
├── client/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   ├── styles/      # CSS files
│   │   ├── App.js       # Main app component
│   │   └── index.js     # React entry point
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and other configuration:
```
MONGODB_URI=mongodb://localhost:27017/ticket_system
JWT_SECRET=your-secret-key
PORT=5000
```

5. Start the server:
```bash
npm start
```

Server will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

Frontend will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Masters
- `GET /api/master/departments` - List departments
- `POST /api/master/departments` - Create department
- `PUT /api/master/departments/:id` - Update department
- `DELETE /api/master/departments/:id` - Delete department

- `GET /api/master/categories` - List categories
- `POST /api/master/categories` - Create category
- `PUT /api/master/categories/:id` - Update category
- `DELETE /api/master/categories/:id` - Delete category

- `GET /api/master/subcategories` - List sub-categories
- `POST /api/master/subcategories` - Create sub-category
- `PUT /api/master/subcategories/:id` - Update sub-category (change resolver here)
- `DELETE /api/master/subcategories/:id` - Delete sub-category

- `GET /api/master/users` - List users
- `POST /api/master/users` - Create user
- `PUT /api/master/users/:id` - Update user
- `DELETE /api/master/users/:id` - Delete user

### Tickets
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - List tickets (filtered by user role)
- `GET /api/tickets/:id` - Get ticket details
- `PUT /api/tickets/:id/status` - Update ticket status
- `PUT /api/tickets/:id/resolution` - Add resolution notes
- `POST /api/tickets/:id/comments` - Add comment
- `PUT /api/tickets/:id/reopen` - Reopen resolved ticket

## Usage Guide

### Creating a Ticket
1. Login as a Ticket Creator
2. Click "Create Ticket"
3. Select Department → Category → Sub-Category
4. Add Subject, Description, Priority
5. Submit - ticket auto-assigns to resolver

### Resolving a Ticket
1. Login as a Ticket Resolver
2. View "Assigned Tickets"
3. Click on a ticket
4. Update status and add resolution notes
5. Add comments as needed
6. Mark as "Resolved" or "Closed"

### Managing Masters
1. Login as System Administrator
2. Access admin section
3. Manage Departments, Categories, Sub-Categories, Users
4. **Important**: Change sub-category assignments in Sub-Category Master - no code changes needed

### Reopening a Ticket
1. As Ticket Creator, view ticket details
2. If ticket is "Resolved", click "Reopen Ticket"
3. Ticket returns to "Open" status

## Key Features Implemented

✅ Complete audit trail with timestamp and user info
✅ Auto-assignment based on sub-category master
✅ Email notifications (configurable via .env)
✅ In-app comments and resolution tracking
✅ Role-based access control
✅ Status workflow management
✅ Full ticket history
✅ Admin master management
✅ User and department management
✅ Attachment support structure (ready for file upload implementation)

## Environment Variables

### Server (.env)
```
MONGODB_URI - MongoDB connection string
JWT_SECRET - JWT secret key
PORT - Server port (default: 5000)
SMTP_HOST - Email server host
SMTP_PORT - Email server port
SMTP_USER - Email username
SMTP_PASS - Email password
EMAIL_FROM - From email address
```

### Client (.env)
```
REACT_APP_API_URL - API server URL (default: http://localhost:5000/api)
```

## Future Enhancements

- File upload for attachments
- Advanced search and filters
- Ticket SLA tracking
- User notifications dashboard
- Report generation
- Email integration improvements
- Two-factor authentication

## License

MIT

## Support

For issues or questions, please contact the development team.
