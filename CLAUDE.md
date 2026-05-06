# CLAUDE.md — Backend Guide

## Project Overview
This is a professional Lead Finder SaaS backend built with Node.js, Express, and MongoDB. It follows a modular architecture: **Controllers -> Services -> Models**.

## Folder Structure
- `src/config/`: Database connection and logging setup.
- `src/controllers/`: Handle incoming requests and send responses via `sendResponse` util.
- `src/middleware/`: Authentication, error handling, validation, and rate limiting.
- `src/models/`: Mongoose schemas (User, Lead).
- `src/routes/`: API route definitions using versioning (`/api/v1`).
- `src/services/`: Core business logic and database interactions.
- `src/utils/`: Standardized response helper, token generation, and constants.

## Security Rules Summary
1. **Auth**: Use `protect` middleware for all sensitive routes.
2. **Owner Scoping**: All lead queries must include `{ owner: req.user.id }`.
3. **Validation**: Use `validate` middleware with `express-validator` chains on all POST/PUT routes.
4. **Soft Delete**: Use `{ isDeleted: false }` filter on all GET queries; never hard delete.
5. **Rate Limiting**: `generalLimiter` on all `/api` routes, `authLimiter` on auth routes.
6. **NoSQL Injection**: Prevented by `mongoSanitize`.
7. **HTTP Pollution**: Prevented by `hpp`.

## How to Add New Routes
1. Create/update a service in `src/services/`.
2. Create/update a controller in `src/controllers/`.
3. Define the route in `src/routes/` using appropriate middleware (protect, validate).
4. Export the router and use it in `src/server.js`.

## How to Add New Models
1. Create a new file in `src/models/`.
2. Define the schema with appropriate validation and timestamps.
3. Export the model and use it in services.

## What NOT to Do
- **NO** business logic in controllers or routes.
- **NO** hardcoded secrets or URLs.
- **NO** hard deletes (always use soft delete).
- **NO** exposing internal error details in production.
- **NO** direct database access from routes (always use services).
- **NO** skipping input validation.
