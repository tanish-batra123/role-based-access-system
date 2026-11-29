# 🔐 RBAC Authentication API

A backend authentication and authorization system built using **Node.js, Express.js, and MongoDB**, implementing Role-Based Access Control (RBAC) with JWT authentication, refresh-token cookies, and permission-based authorization.

The system provides secure user authentication and controls access to protected resources based on assigned roles and permissions.

## 🚀 Features

- **User Authentication**
  - User registration and login
  - Password hashing using bcrypt
  - JWT-based authentication
  - Short-lived access tokens

- **Token Management**
  - Access token and refresh token implementation
  - HTTP-only cookies for refresh tokens
  - Refresh token endpoint to generate new access tokens
  - Secure logout with refresh-cookie clearing

- **Role-Based Access Control (RBAC)**
  - Dynamic role management
  - Permission-based authorization
  - Role and permission mapping
  - Middleware-based access protection

- **Database Management**
  - MongoDB integration using Mongoose
  - Separate User, Role, and Permission models
  - Automatic seeding of roles and permissions at startup

- **Protected Routes**
  - Authentication middleware
  - Role-based authorization middleware
  - Protected user profile endpoint

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| Cookie Parser | Cookie handling |
| dotenv | Environment configuration |

## 📁 Project Setup

### Prerequisites

- Node.js
- MongoDB
- npm

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://localhost:27017/rbac

ACCESS_SECRET=replace-with-a-long-random-secret
REFRESH_SECRET=replace-with-another-long-random-secret

PORT=3000
```

### 4. Start the development server

```bash
npm run dev
```

Server will run at:

```text
http://localhost:3000
```

## 🔑 Authentication Flow

The application uses a dual-token authentication mechanism.

1. **Login:** User submits credentials.
2. **Verification:** Password is verified against the hashed password stored in MongoDB.
3. **Token Generation:** Server generates an access token and a refresh token.
4. **Access Token:** Used to authenticate protected API requests.
5. **Refresh Token:** Stored in an HTTP-only cookie and used to generate a new access token when the current one expires.
6. **Logout:** Refresh-token cookie is cleared.

## 🛡️ Role-Based Access Control Flow

RBAC determines what resources a user can access based on their assigned role and permissions.

```text
Client Request
      |
