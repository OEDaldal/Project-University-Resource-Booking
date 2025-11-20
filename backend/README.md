

## stack

- **Node.js** + **Express** - REST API server
- **SQLite** - File-based database
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Handle frontend requests

## Project Structure

```
backend/
├── server.js           # Entry point
├── db.js              # Database connection & initialization
├── middleware/
│   └── auth.js        # JWT verification middleware
├── routes/
│   ├── auth.js        # Authentication endpoints
│   ├── resources.js   # Resource CRUD
│   ├── bookings.js    # Booking management
│   └── stats.js       # Admin statistics
└── package.json
```

## Database Schema

### users
- id, username, email, password_hash, first_name, last_name, role, created_at

### resources
- id, title, category, tags (JSON), capacity, image_url, location, is_available, description, created_at

### bookings
- id, user_id, resource_id, date, time, purpose, status, created_at

### unavailability
- id, resource_id, date, start_time, end_time, reason

## API Endpoints

### Auth (`/api/auth`)
- `POST /register` - Create account
- `POST /login` - Get JWT token
- `POST /logout` - Clear session
- `GET /me` - Get current user (protected)

### Resources (`/api/resources`)
- `GET /` - List all (public)
- `GET /:id` - Get single (public)
- `POST /` - Create (admin only)
- `PUT /:id` - Update (admin only)
- `DELETE /:id` - Delete (admin only)
- `POST /:id/unavailability` - Add unavailable dates (admin)
- `DELETE /:id/unavailability/:unavailId` - Remove (admin)

### Bookings (`/api/bookings`)
- `GET /` - List (own bookings or all if admin)
- `POST /` - Create booking request (authenticated)
- `PUT /:id` - Modify (owner only)
- `DELETE /:id` - Cancel (owner or admin)
- `PATCH /:id/approve` - Approve (admin only)
- `PATCH /:id/reject` - Reject (admin only)

### Stats (`/api/stats`) - Admin only
- `GET /summary` - Overview stats
- `GET /bookings-by-resource` - Booking counts per resource

## Key Features

- JWT stored in httpOnly cookies
- Role-based middleware (checkAuth, checkAdmin)
- Booking conflict validation
- Simple error handling

## Installation

```bash
npm install
```

## Run

```bash
npm start
```

## Next Steps - Implementation Roadmap

### 1. Connect Database to Server
- Import `initializeDatabase` in `server.js`
- Call initialization on server startup
- Create `.gitignore` to exclude `campusbook.db`

### 2. Create Authentication Middleware
- `middleware/auth.js` - JWT verification
- `verifyToken()` - Extract and verify JWT from cookies
- `requireAuth()` - Protect authenticated routes
- `requireAdmin()` - Protect admin-only routes

### 3. Implement Auth Routes (`routes/auth.js`)
- POST `/register` - Hash password with bcrypt, create user
- POST `/login` - Verify credentials, generate JWT, set httpOnly cookie
- POST `/logout` - Clear JWT cookie
- GET `/me` - Return current user info (exclude password)

### 4. Implement Resource Routes (`routes/resources.js`)
- GET `/` - Query all resources with optional filters
- GET `/:id` - Query single resource by id
- POST `/` - Insert new resource (admin only)
- PUT `/:id` - Update resource (admin only)
- DELETE `/:id` - Delete resource (admin only)
- POST `/:id/unavailability` - Add unavailability entry
- DELETE `/:id/unavailability/:unavailId` - Remove unavailability

### 5. Implement Booking Routes (`routes/bookings.js`)
- GET `/` - Query bookings (user sees own, admin sees all)
- POST `/` - Create booking with conflict validation
- PUT `/:id` - Update booking (owner only)
- DELETE `/:id` - Delete booking (owner or admin)
- PATCH `/:id/approve` - Set status to approved (admin)
- PATCH `/:id/reject` - Set status to rejected (admin)

### 6. Implement Stats Routes (`routes/stats.js`)
- GET `/summary` - Count queries for dashboard stats
- GET `/bookings-by-resource` - Aggregate bookings per resource

### 7. Wire Routes to Server
- Import all route files in `server.js`
- Mount routes: `app.use('/api/auth', authRoutes)`
- Add basic error handling middleware

### 8. Test API
- Use Postman/Thunder Client to test each endpoint
- Verify authentication flow
- Test role-based access control
- Validate booking conflicts

### 9. Connect Frontend
- Update frontend API calls to point to `http://localhost:3000`
- Replace localStorage logic with API calls
- Handle JWT cookies
- Test full user flow

### 10. Production Prep (Optional)
- Add input validation
- Add rate limiting
- Add request logging
- Environment variables for secrets
- Error handling improvements
