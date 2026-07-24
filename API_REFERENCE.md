# API Reference

Complete API documentation for the Ticket Management System.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/*`) require authentication via JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Get token by logging in:
```
POST /auth/login
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123",
  "department": "60d5ec49c1234567890abcd1",
  "role": "Ticket Creator"
}

Response: 201 Created
{
  "user": { id, name, email, role, department },
  "token": "eyJhbGc..."
}
```

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}

Response: 200 OK
{
  "user": { id, name, email, role, department },
  "token": "eyJhbGc..."
}
```

### Get Profile
```
GET /auth/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Ticket Creator",
  "department": { ... },
  "isActive": true
}
```

---

## Ticket Endpoints

### Create Ticket
```
POST /tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "department": "60d5ec49c1234567890abcd1",
  "category": "60d5ec49c1234567890abcd2",
  "subCategory": "60d5ec49c1234567890abcd3",
  "subject": "Cannot connect to network",
  "description": "My computer lost network connection...",
  "priority": "High"
}

Response: 201 Created
{
  "_id": "...",
  "ticketNumber": "TKT-1001",
  "subject": "Cannot connect to network",
  "status": "Open",
  "assignedTo": "60d5ec49c1234567890abcd5",
  ...
}
```

**Required Roles**: Ticket Creator, System Administrator

### List Tickets
```
GET /tickets?status=Open&role=Ticket Creator
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "...",
    "ticketNumber": "TKT-1001",
    "subject": "...",
    "status": "Open",
    ...
  }
]
```

**Query Parameters**:
- `status`: Filter by status (Open, In Progress, On Hold, Resolved, Closed)
- `role`: User role for filtering (auto-filters by current user)

### Get Ticket Details
```
GET /tickets/:ticketId
Authorization: Bearer <token>

Response: 200 OK
{
  "ticket": {
    "_id": "...",
    "ticketNumber": "TKT-1001",
    "subject": "...",
    "creator": { ... },
    "assignedTo": { ... },
    ...
  },
  "comments": [
    {
      "_id": "...",
      "author": { ... },
      "comment": "Working on this...",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "history": [
    {
      "action": "Created",
      "changedBy": { name, email },
      "timestamp": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### Update Ticket Status
```
PUT /tickets/:ticketId/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "In Progress"
}

Response: 200 OK
{ ... updated ticket ... }
```

**Required Roles**: Ticket Resolver, System Administrator

**Valid Statuses**: Open, In Progress, On Hold, Resolved, Closed

### Add Resolution Notes
```
PUT /tickets/:ticketId/resolution
Authorization: Bearer <token>
Content-Type: application/json

{
  "resolution": "Issue was caused by incorrect network settings. Fixed by resetting network adapter."
}

Response: 200 OK
{ ... updated ticket ... }
```

**Required Roles**: Ticket Resolver, System Administrator

### Add Comment
```
POST /tickets/:ticketId/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "comment": "Checked the cables, everything looks fine."
}

Response: 201 Created
{
  "_id": "...",
  "comment": "Checked the cables, everything looks fine.",
  "author": { name, email },
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Required Roles**: Any authenticated user

### Reopen Ticket
```
PUT /tickets/:ticketId/reopen
Authorization: Bearer <token>

Response: 200 OK
{ ... ticket with status: "Open" ... }
```

**Required Roles**: Ticket Creator, System Administrator

---

## Master Data Endpoints

All master endpoints require `System Administrator` role (except GET).

### Departments

#### List
```
GET /master/departments
```

#### Create
```
POST /master/departments
{
  "name": "IT",
  "description": "Information Technology Department"
}
```

#### Update
```
PUT /master/departments/:id
{
  "name": "IT & Support",
  "description": "..."
}
```

#### Delete
```
DELETE /master/departments/:id
```

### Categories

#### List
```
GET /master/categories?departmentId=:deptId
```

#### Create
```
POST /master/categories
{
  "name": "Hardware Issues",
  "department": ":deptId",
  "description": "..."
}
```

#### Update
```
PUT /master/categories/:id
```

#### Delete
```
DELETE /master/categories/:id
```

### Sub-Categories

#### List
```
GET /master/subcategories?categoryId=:catId
```

#### Create
```
POST /master/subcategories
{
  "name": "Monitor Issues",
  "category": ":categoryId",
  "assignedResolver": ":userId",
  "description": "..."
}
```

**Important**: The `assignedResolver` field determines who gets assigned new tickets in this sub-category.

#### Update (Change Resolver)
```
PUT /master/subcategories/:id
{
  "assignedResolver": ":newUserId"
}
```

This is how you change ticket assignment - no code changes needed!

#### Delete
```
DELETE /master/subcategories/:id
```

### Users

#### List
```
GET /master/users?role=Ticket Resolver&departmentId=:deptId
```

#### Create
```
POST /master/users
{
  "name": "Jane Resolver",
  "email": "jane@example.com",
  "password": "securepass123",
  "department": ":deptId",
  "role": "Ticket Resolver"
}
```

#### Update
```
PUT /master/users/:id
{
  "name": "Jane Smith",
  "role": "Ticket Resolver"
}
```

#### Delete (Deactivate)
```
DELETE /master/users/:id
```

---

## Error Responses

All errors follow this format:

```
{
  "error": "Error message describing what went wrong"
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (invalid input)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Server Error

---

## Examples

### Complete Ticket Creation Flow

1. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"creator@test.com","password":"password123"}'
```

2. Get departments
```bash
curl -X GET http://localhost:5000/api/master/departments \
  -H "Authorization: Bearer YOUR_TOKEN"
```

3. Get categories for department
```bash
curl -X GET "http://localhost:5000/api/master/categories?departmentId=DEPT_ID" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

4. Get sub-categories for category
```bash
curl -X GET "http://localhost:5000/api/master/subcategories?categoryId=CAT_ID" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

5. Create ticket
```bash
curl -X POST http://localhost:5000/api/tickets \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "department":"DEPT_ID",
    "category":"CAT_ID",
    "subCategory":"SUBCAT_ID",
    "subject":"Issue title",
    "description":"Detailed description",
    "priority":"High"
  }'
```

---

## Rate Limiting

Currently not implemented. Add to TODO list for production deployment.

---

## Support

For API issues or questions, check:
- DEVELOPER_NOTES.md
- PROJECT_STRUCTURE.md
- Server logs: `npm run dev` (development)
