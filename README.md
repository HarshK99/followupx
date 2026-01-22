# FollowUpX Backend

Phase 1 backend for distributor follow-up management system.

## Tech Stack

- Node.js with TypeScript
- Fastify as HTTP framework
- Prisma as ORM
- Neon PostgreSQL as database
- JWT-based authentication

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your Neon PostgreSQL connection string for `DATABASE_URL`
   - Set a secure `JWT_SECRET`

3. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```

4. Push database schema:
   ```bash
   npm run prisma:db:push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The server will start on port 3000 (or as specified in `.env`).

## Health Check

Visit `http://localhost:3000/health` to check if the server is running.

## API Endpoints

### Authentication
- `POST /auth/login` - Login with name and password

### Salesperson APIs
- `POST /api/visit-events` - Create visit event
- `POST /api/follow-ups` - Create follow-up
- `GET /api/vendors` - List vendors

### Sales Manager APIs
- `GET /api/follow-ups?filter=today|overdue|upcoming` - List follow-ups
- `POST /api/follow-ups/:id/outcome` - Add outcome to follow-up
- `PATCH /api/follow-ups/:id/reschedule` - Reschedule follow-up

## Postman Collection

Import `FollowUpX_Postman_Collection.json` for example requests and responses.

## Project Structure

```
src/
├── app.ts                 # Fastify app setup
├── server.ts              # Server entry point
├── common/                # Shared utilities
│   ├── auth/              # JWT auth middleware & utils
│   ├── config/            # Environment config
│   ├── constants/         # Constants
│   ├── enums/             # Type-safe enums
│   ├── errors/            # Custom error classes
│   ├── validation/        # Validation schemas
│   └── utils/             # Utility functions
└── domains/               # Domain-driven modules
    ├── auth/
    ├── distributor/
    ├── user/
    ├── vendor/
    ├── visit-event/
    ├── follow-up/
    └── follow-up-outcome/
        ├── index.ts       # Exports
        ├── routes.ts      # REST endpoints
        ├── services.ts    # Business logic
        ├── repository.ts  # Data access
        └── schemas.ts     # Request/Response schemas
```

## Phase 1 Goals

- REST APIs for core workflows
- Role-based permissions (salesperson vs sales_manager)
- Input validation with Zod
- Transaction handling
- Clean API responses
- Server-side overdue logic
- Location never blocks follow-up creation