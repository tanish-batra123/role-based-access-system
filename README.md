# RBAC Authentication API

A Node.js and Express.js authentication API implementing **Role-Based Access Control (RBAC)** with MongoDB, JWT authentication, and Redis-based session management.

The project demonstrates secure authentication using short-lived access tokens, refresh-token rotation, server-side token revocation, and role/permission-based authorization.

## Features

### Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Short-lived access tokens
- Refresh tokens stored in HTTP-only cookies
- Access token renewal using refresh tokens
- Protected user profile endpoint

### Refresh Token Management
- Refresh Token Rotation
- Unique `sid` (Session ID) for every login session
- Unique `jti` (JWT ID) for every refresh token
- Redis-based refresh session storage
- Atomic refresh-token rotation using Redis Lua scripts
- Refresh-token replay protection
- Revocation of refresh sessions during logout
- Automatic session expiration using Redis TTL

### Authorization
- Role-Based Access Control (RBAC)
- Permission-based access control
- Authentication and authorization middleware
- MongoDB models for Users, Roles, and Permissions
- Automatic seeding of roles and permissions at startup

### Security
- Access token blacklisting using Redis
- Server-side token revocation
- HTTP-only refresh-token cookies
- Centralized error handling
- Separate access-token and refresh-token secrets

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JWT | Authentication tokens |
| bcrypt | Password hashing |
| Redis (Upstash) | Session management and token revocation |
| Cookie Parser | Reading HTTP cookies |
| dotenv | Environment configuration |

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

Configure your Redis connection credentials according to your Redis client configuration.

**Never commit your `.env` file or expose your secrets publicly.**

## Run the Project

Start the development server:

```bash
npm run dev
```

Server runs at:

```text
http://localhost:3000
```

## API Endpoints

All API routes use the `/api/v1` prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/v1/register` | Register a new user |
| POST | `/api/v1/login` | Login user |
| POST | `/api/v1/refresh` | Rotate refresh token and generate a new access token |
| POST | `/api/v1/logout` | Revoke session and blacklist access token |
| GET | `/api/v1/profile` | Get authenticated user profile |

## Authentication Flow

1. User registers with name, email, and password.
2. Password is hashed using bcrypt before storing it in MongoDB.
3. User logs in with valid credentials.
4. Server generates:
   - Short-lived access token
   - Refresh token with a unique session ID (`sid`) and token ID (`jti`)
5. Refresh token is stored in an HTTP-only cookie.
6. Redis stores the current valid refresh-token JTI against its session ID.
7. Access token is sent with protected API requests.
8. When the access token expires, the client calls the refresh endpoint.
9. Server verifies the refresh token and checks its JTI against Redis.
10. A new refresh token is generated and the previous JTI is atomically replaced in Redis.
11. Reusing an old refresh token is rejected.
12. On logout, the refresh session is revoked and the access token is blacklisted.

## Refresh Token Rotation

The application implements refresh-token rotation to prevent the reuse of previously issued refresh tokens.

Each login creates an independent session.

Example Redis structure:

```text
refresh-session:<SID-1> -> <JTI-1>
refresh-session:<SID-2> -> <JTI-2>
refresh-session:<SID-3> -> <JTI-3>
```

During a successful refresh:

- The existing refresh token is verified.
- Its `sid` and `jti` are extracted.
- Redis checks whether the JTI matches the currently valid session token.
- A new refresh token with the same SID and a different JTI is generated.
- A Redis Lua script atomically validates the old JTI and replaces it with the new JTI.
- The new refresh token is sent through an HTTP-only cookie.

If an old refresh token is reused, the JTI validation fails and the request is rejected with `401 Unauthorized`.

## Redis Session Management

Redis is used for two important purposes:

**1. Refresh Session Storage**

Stores the currently valid refresh-token JTI for each login session.

**2. Access Token Blacklisting**

Stores revoked access-token JTIs until their original expiration