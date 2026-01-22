# Getting Started

Quick setup guide for FollowUpX backend development.

## Prerequisites

- **Node.js**: Version 20.x or higher
- **npm**: Latest version
- **Git**: For version control
- **PostgreSQL Database**: Neon account (or local PostgreSQL)

## Local Development Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd followupx-backend
npm install
```

### 2. Environment Configuration

Copy the environment template:
```bash
cp .env.example .env
```

Edit `.env` with your database URL:
```env
DATABASE_URL="postgresql://username:password@hostname:5432/database?sslmode=require"
JWT_SECRET="your-super-secret-jwt-key-here"
```

### 3. Database Setup

Push the schema to your database:
```bash
npm run prisma:generate
npm run prisma:db:push
```

### 4. Seed Initial Data

Populate with test data:
```bash
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`.

## Testing the APIs

### Health Check
```bash
curl http://localhost:3000/health
# Response: {"status": "ok"}
```

### Authentication
```bash
# Login as salesperson
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"name": "Ramesh Patel", "password": "password123"}'

# Response includes JWT token
```

### API Testing
Use the JWT token from login in Authorization header:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:3000/api/vendors
```

## Postman Collection

1. Import `FollowUpX_Postman_Collection.json`
2. Set environment variables:
   - `base_url`: `http://localhost:3000`
   - `jwt_token`: (from login response)
3. Run the authentication request first
4. Test other endpoints

## Development Workflow

### Code Changes
1. Create feature branch: `git checkout -b feature/new-api`
2. Make changes following the domain structure
3. Test with Postman
4. Commit: `git commit -m "Add new API endpoint"`

### Database Changes
1. Update `prisma/schema.prisma`
2. Generate client: `npm run prisma:generate`
3. Push schema: `npm run prisma:db:push`
4. Update seed data if needed

### Testing Changes
- Use Postman for API testing
- Check server logs for errors
- Verify database state with Prisma Studio: `npm run prisma:studio`

## Available Test Accounts

After seeding, you can login with:

| Name | Role | Password |
|------|------|----------|
| Ramesh Patel | salesperson | password123 |
| Amit Shah | sales_manager | password123 |

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` in `.env`
- Check Neon dashboard for connection details
- Ensure SSL mode is set to `require`

### Authentication Problems
- Verify JWT_SECRET is set
- Check token expiration (1 hour)
- Ensure correct user credentials

### Port Conflicts
- Change PORT in `.env` if 3000 is busy
- Check for other Node processes

### Build Errors
- Run `npm install` to ensure dependencies
- Check TypeScript errors: `npm run build`
- Verify Node.js version: `node --version`

## Project Structure

```
followupx-backend/
├── src/                    # Source code
│   ├── domains/           # Business domains
│   ├── common/            # Shared utilities
│   ├── app.ts             # Fastify app
│   └── server.ts          # Server entry
├── prisma/                # Database schema
├── docs/                  # Documentation
├── seed.sql               # Initial data
├── FollowUpX_Postman_Collection.json  # API tests
└── package.json          # Dependencies
```

## Next Steps

1. **Explore APIs**: Use Postman to test all endpoints
2. **Read Documentation**: Check `docs/` for detailed guides
3. **Understand Architecture**: Review `docs/architecture.md`
4. **Plan Features**: See business logic in `docs/business-logic.md`

## Support

- **API Documentation**: `docs/api-reference.md`
- **Database Schema**: `docs/database-schema.md`
- **Business Logic**: `docs/business-logic.md`
- **Data Models**: `docs/data-models.md`