# Project Management API

A RESTful API for managing projects, tasks, notes, and users. Built with Node.js, Express, and MongoDB.

## Table of Contents

- [Features](#features)
- [Endpoints](#endpoints)
- [Middlewares](#middlewares)
- [Packages Used](#packages-used)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)

---

## Features

- User authentication (JWT)
- Project creation and membership management
- Task and subtask management with file uploads
- Notes for projects
- Email verification and password reset
- Role-based access control

---

## Endpoints

### Auth

- `POST /api/v1/auth/register` — Register a new user
- `POST /api/v1/auth/login` — Login user
- `POST /api/v1/auth/refresh-token` — Refresh JWT token
- `GET /api/v1/auth/verify-email/:verificationToken` — Verify email
- `POST /api/v1/auth/forgot-password` — Request password reset
- `POST /api/v1/auth/reset-password/:resetToken` — Reset password
- `POST /api/v1/auth/logout` — Logout user
- `GET /api/v1/auth/current-user` — Get current user info
- `POST /api/v1/auth/change-password` — Change password
- `POST /api/v1/auth/resend-email-verification` — Resend verification email

### Projects

- `GET /api/v1/projects` — List user's projects
- `POST /api/v1/projects` — Create a new project
- `GET /api/v1/projects/:projectId` — Get project details
- `PUT /api/v1/projects/:projectId` — Update project
- `DELETE /api/v1/projects/:projectId` — Delete project
- `GET /api/v1/projects/:projectId/members` — List project members
- `POST /api/v1/projects/:projectId/members` — Add member
- `PUT /api/v1/projects/:projectId/members/:userId` — Update member role
- `DELETE /api/v1/projects/:projectId/members/:userId` — Remove member

### Tasks

- `GET /api/v1/tasks/:projectId` — List tasks for a project
- `POST /api/v1/tasks/:projectId` — Create a task (supports file upload)
- `GET /api/v1/tasks/:projectId/t/:taskId` — Get task details
- `PUT /api/v1/tasks/:projectId/t/:taskId` — Update task
- `DELETE /api/v1/tasks/:projectId/t/:taskId` — Delete task
- `POST /api/v1/tasks/:projectId/t/:taskId/subtasks` — Create subtask
- `PUT /api/v1/tasks/:projectId/st/:subTaskId` — Update subtask
- `DELETE /api/v1/tasks/:projectId/st/:subTaskId` — Delete subtask

### Notes

- `GET /api/v1/notes/:projectId` — List notes for a project
- `POST /api/v1/notes/:projectId` — Create note
- `GET /api/v1/notes/:projectId/n/:noteId` — Get note
- `PUT /api/v1/notes/:projectId/n/:noteId` — Update note
- `DELETE /api/v1/notes/:projectId/n/:noteId` — Delete note

### Healthcheck

- `GET /api/v1/healthcheck` — Check API status

---

## Middlewares

- **Authentication**: [`verifyJWT`](src/middlewares/auth.middleware.js)
- **Role-based Access**: [`validateProjectPermission`](src/middlewares/auth.middleware.js)
- **Validation**: [`validate`](src/middlewares/validator.middleware.js)
- **File Uploads**: [`upload`](src/middlewares/multer.middleware.js)
- **Global Error Handler**: Custom error handling in [`app.js`](src/app.js)
- **Security**: Helmet, CORS, compression, cookie-parser

---

## Packages Used

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcrypt**: Password hashing
- **express-validator**: Request validation
- **multer**: File uploads
- **nodemailer**: Email sending
- **mailgen**: Email template generation
- **helmet**: Security headers
- **cors**: Cross-origin requests
- **compression**: Response compression
- **cookie-parser**: Cookie handling
- **dotenv**: Environment variables

---

## Getting Started

1. Clone the repository
2. Install dependencies:  
   `npm install`
3. Set up your `.env` file (see below)
4. Start the server:  
   `npm run dev`

---

## Environment Variables

Required in `.env`:

```
PORT=8000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_jwt_secret
ACCESS_TOKEN_EXPIRY=1h
REFRESH_TOKEN_SECRET=your_jwt_refresh_secret
REFRESH_TOKEN_EXPIRY=7d
MAILTRAP_SMTP_HOST=your_mailtrap_host
MAILTRAP_SMTP_PORT=your_mailtrap_port
MAILTRAP_SMTP_USER=your_mailtrap_user
MAILTRAP_SMTP_PASS=your_mailtrap_pass
SERVER_URL=http://localhost:8000
CORS_ORIGIN=http://localhost:5173
```

---

## License
