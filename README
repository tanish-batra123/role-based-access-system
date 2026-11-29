# RBAC Authentication API

A Node.js and Express.js authentication API implementing **Role-Based Access Control (RBAC)** with MongoDB, JWT access tokens, and refresh-token cookies.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Short-lived access tokens
- Refresh tokens stored in HTTP-only cookies
- Access token renewal using refresh tokens
- Protected user profile endpoint
- Role-based authorization middleware
- Permission-based access control
- MongoDB models for Users, Roles, and Permissions
- Automatic seeding of roles and permissions at startup

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser
- dotenv

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://localhost:27017/rbac
ACCESS_SECRET=your-access-secret
REFRESH_SECRET=your-refresh-secret
PORT=3000
```

## Run the Project

Start the development server:

```bash
npm run dev
```

Server runs at:

`http://localhost:3000`

## API Endpoints

All API routes use the `/api/v1` prefix.

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | `/` | Check server status |
| POST | `/api/v1/register` | Register a new user |
| POST | `/api/v1/login` | Login user |
| GET | `/api/v1/refresh` | Generate a new access token |
| GET | `/api/v1/logout` | Clear refresh-token cookie |
| GET | `/api/v1/profile` | Get authenticated user profile |

## Authentication Flow

1. User registers with name, email, password, and role.
2. Password is hashed using bcrypt.
3. User logs in with valid credentials.
4. Server generates an access token and refresh token.
5. Refresh token is stored in an HTTP-only cookie.
6. Access token is sent with protected API requests.
7. When the access token expires, the refresh endpoint generates a new access token.
8. Logout clears the refresh-token cookie.

## Authorization Flow

The application uses Role-Based Access Control to restrict resources based on user roles and permissions.

```text
Client Request
      |
      v
Authentication Middleware
      |
      v
Verify JWT Access Token
      |
      v
Extract User ID
      |
      v
Fetch User Roles
      |
      v
Authorization Middleware
      |
      v
Check Role / Permission
      |
      +---- Allowed ----> Controller
      |
      +---- Denied -----> 403 Forbidden
```

## Protected Routes

The profile endpoint requires a valid access token.

Include the following header in your request:

```http
Authorization: Bearer <access-token>
```

## Security

- Passwords are hashed before storing them in MongoDB.
- Access tokens have a short expiration time.
- Refresh tokens use HTTP-only cookies.
- Authentication and authorization are handled separately.
- Environment variables are used for sensitive configuration.

For production, enable secure cookies, HTTPS, refresh-token rotation, and server-side token revocation.

## Project Objective

The goal of this project is to understand and implement authentication and authorization mechanisms used in real-world backend applications.

It demonstrates JWT authentication, refresh-token management, middleware-based authorization, and dynamic role and permission management.

---

**Built with Node.js, Express.js, MongoDB and JWT.**
