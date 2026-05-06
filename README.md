# Lead Finder SaaS Backend

A professional, secure, and scalable backend system for a Lead Finder SaaS application. Built with Node.js, Express, and MongoDB.

## Features

- **Security**: JWT-based authentication with access and refresh tokens.
- **Protection**: Helmet headers, CORS, NoSQL injection prevention, and HTTP parameter pollution prevention.
- **Rate Limiting**: Multiple layers of rate limiting to prevent abuse.
- **Validation**: Strict input validation using express-validator.
- **Soft Delete**: Data is never hard-deleted, only marked as deleted.
- **Pagination**: Efficient pagination and filtering for lead lists.
- **Logging**: Request logging with Morgan and application logging with Winston.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas (Mongoose ODM)
- JWT (jsonwebtoken)
- bcryptjs
- Helmet, CORS, express-rate-limit
- winston & morgan

## Folder Structure

```
backend/
├── src/
│   ├── config/         # Database and Logger configuration
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Auth, Error, Rate limiting, Validation
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic
│   ├── utils/          # Helpers and constants
│   └── server.js       # App entry point
├── .env                # Environment variables
├── .env.example        # Template for env variables
├── package.json
└── README.md
```

## Installation

1. Clone the repository.
2. Navigate to the `backend` directory.
3. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables Setup

Create a `.env` file in the root of the `backend` folder and add the following variables:

```
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_64_char_random_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_different_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
MAX_LOGIN_ATTEMPTS=5
LOCK_TIME=15
```

## Running Locally

To start the server in development mode (with nodemon):
```bash
npm run dev
```

To start the server in production mode:
```bash
npm start
```

## API Endpoint Reference

### Auth Endpoints
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and get tokens
- `POST /api/v1/auth/refresh` - Get a new access token
- `POST /api/v1/auth/logout` - Logout (invalidate token)
- `GET /api/v1/auth/me` - Get current user profile (Protected)

### Lead Endpoints (All Protected)
- `GET /api/v1/leads` - Get all leads (Paginated, Filtered)
- `POST /api/v1/leads` - Create a new lead
- `GET /api/v1/leads/:id` - Get a single lead
- `PUT /api/v1/leads/:id` - Update a lead
- `DELETE /api/v1/leads/:id` - Soft delete a lead
- `GET /api/v1/leads/search` - Search leads

### System
- `GET /api/v1/health` - Health check

## Deployment Guide

### Railway Deployment (Recommended)
1.  **Prepare**: Ensure `.env` is in `.gitignore` (it is).
2.  **GitHub**: Push your code to a private GitHub repository.
3.  **Railway**: Create a new project and select "Deploy from GitHub repo".
4.  **Variables**: In the Railway dashboard, go to the **Variables** tab and add:
    *   `MONGO_URI`: Your MongoDB Atlas connection string.
    *   `JWT_SECRET`: A long random string.
    *   `JWT_REFRESH_SECRET`: Another long random string.
    *   `FRONTEND_URL`: Your deployed frontend URL.
    *   `NODE_ENV`: Set to `production`.
5.  **Deploy**: Railway will automatically detect the `start` script in `package.json` and deploy.

### Local Development
1.  **Clone**: `git clone <repo-url>`
2.  **Install**: `npm install`
3.  **Config**: Create `.env` from `.env.example` and fill in your values.
4.  **Run**: `npm run dev`

## Security Summary
*   **Environment Variables**: All sensitive data is managed via `.env` and never committed.
*   **Git Safety**: `.gitignore` is pre-configured to block sensitive files.
*   **Password Hashing**: Bcrypt with 12 salt rounds.
*   **JWT Security**: Separate access and refresh tokens.
*   **Owner Isolation**: Users can only see/edit their own leads.
