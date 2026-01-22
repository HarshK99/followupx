# Architecture

System design, patterns, and technical decisions for FollowUpX backend.

## System Overview

FollowUpX is a distributor follow-up management system built with a modular, domain-driven architecture. The system manages sales follow-ups, visit tracking, and customer interactions for distributors.

## Technology Stack

### Core Technologies
- **Runtime**: Node.js 20.x with TypeScript
- **Framework**: Fastify (HTTP server)
- **ORM**: Prisma (database access)
- **Database**: PostgreSQL (Neon serverless)
- **Authentication**: JWT with role-based access control
- **Validation**: Zod schemas
- **Password Hashing**: bcrypt

### Development Tools
- **Build**: TypeScript compiler
- **Process Management**: tsx (development)
- **Testing**: (Not implemented yet)
- **Linting**: (Not implemented yet)

## Architecture Patterns

### Domain-Driven Design (DDD)

The codebase is organized around business domains rather than technical layers:

```
src/
├── domains/           # Business domains
│   ├── auth/         # Authentication domain
│   ├── user/         # User management
│   ├── vendor/       # Vendor management
│   ├── visit-event/  # Visit tracking
│   ├── follow-up/    # Follow-up tasks
│   └── follow-up-outcome/ # Task outcomes
├── common/           # Shared utilities
│   ├── auth/        # Auth middleware & utils
│   ├── config/      # Configuration
│   ├── constants/   # Constants
│   ├── enums/       # Type-safe enums
│   ├── errors/      # Error handling
│   ├── validation/  # Validation schemas
│   └── utils/       # Utilities
└── app.ts           # Application composition
```

Each domain is self-contained with:
- **Routes**: HTTP endpoint definitions
- **Services**: Business logic
- **Repository**: Data access (placeholder)
- **Schemas**: Request/response validation

### Layered Architecture

```
HTTP Layer (Routes)
    ↓
Service Layer (Business Logic)
    ↓
Repository Layer (Data Access)
    ↓
Database Layer (Prisma + PostgreSQL)
```

### Separation of Concerns

- **Routes**: Handle HTTP concerns only (parsing, responses)
- **Services**: Contain business rules and orchestrations
- **Repositories**: Pure data access (currently thin layer)
- **Schemas**: Type-safe request/response validation

## Security Architecture

### Authentication
- JWT-based stateless authentication
- Tokens include user ID, distributor ID, and role
- 1-hour token expiration
- Passwords hashed with bcrypt (salt rounds: 10)

### Authorization
- Role-based access control (RBAC)
- Distributor-level data isolation
- Pre-handler middleware for route protection

### Data Security
- No sensitive data in logs
- Environment variables for secrets
- Foreign key constraints prevent unauthorized access
- Distributor-scoped queries

## Database Design

### Schema Design
- PostgreSQL with UUID primary keys (CUID format)
- Foreign key relationships with CASCADE deletes
- Enum types for controlled vocabularies
- Timestamp fields with microsecond precision
- UTC timezone for all dates

### Data Integrity
- Transaction-wrapped operations for consistency
- Soft deletes using `is_active` flags
- Audit trails with `created_at`/`updated_at`
- Referential integrity constraints

### Performance Considerations
- Automatic indexing on foreign keys
- Distributor-scoped queries for multi-tenancy
- Efficient filtering with database indexes
- Ready for read replicas and caching

## API Design

### RESTful Principles
- Resource-based URLs (`/api/follow-ups`)
- HTTP methods for CRUD operations
- Consistent response formats
- Proper HTTP status codes

### Response Formats
- JSON-only responses
- Consistent error format: `{"error": "message"}`
- Success responses with data objects
- Pagination-ready structure

### Validation
- Runtime type checking with Zod
- Clear validation error messages
- Business rule validation in services
- Input sanitization

## Error Handling

### Error Types
- **ValidationError**: Input validation failures (400)
- **UnauthorizedError**: Missing/invalid authentication (401)
- **ForbiddenError**: Insufficient permissions (403)
- **NotFoundError**: Resource not found (404)
- **AppError**: Generic application errors (500)

### Error Propagation
- Errors bubble up from services to routes
- Centralized error handling in Fastify hooks
- Consistent error logging with context
- User-friendly error messages

## Configuration Management

### Environment Variables
- `.env` files for different environments
- Runtime configuration loading
- Type-safe config access
- Secrets never committed to code

### Constants and Enums
- Centralized enum definitions
- Type-safe enum usage
- Easy maintenance and updates
- Compile-time validation

## Development Workflow

### Code Organization
- Feature branches for development
- Pull requests for code review
- Automated testing (planned)
- Linting and formatting (planned)

### Build Process
- TypeScript compilation to JavaScript
- Source maps for debugging
- Production-ready builds
- Minimal bundle size

### Deployment Ready
- Environment-specific configurations
- Health check endpoints
- Graceful shutdown handling
- Logging and monitoring hooks

## Scalability Considerations

### Horizontal Scaling
- Stateless application design
- Database connection pooling (Neon handles this)
- Ready for load balancer deployment
- Session storage externalized (JWT)

### Database Scaling
- Distributor-based sharding ready
- Read replicas for analytics
- Connection pooling optimized
- Query optimization with indexes

### Performance Optimization
- Efficient database queries
- Minimal data transfer
- Caching layer ready
- Background job processing ready

## Future Extensions

### Planned Architecture
- **Microservices**: Domain splitting for scale
- **Event Sourcing**: Audit trail and analytics
- **CQRS**: Read/write model separation
- **API Gateway**: Centralized API management
- **Message Queue**: Async processing

### Technology Additions
- **Redis**: Caching and session storage
- **RabbitMQ/Kafka**: Message queuing
- **Elasticsearch**: Advanced search
- **Monitoring**: Prometheus + Grafana
- **Testing**: Jest + Supertest

## Code Quality

### TypeScript Best Practices
- Strict type checking enabled
- No `any` types allowed
- Interface segregation
- Generic type usage

### Error Boundaries
- Try-catch in critical paths
- Graceful degradation
- Comprehensive logging
- User-friendly error messages

### Testing Strategy (Planned)
- Unit tests for services
- Integration tests for APIs
- E2E tests for workflows
- Performance testing

This architecture provides a solid foundation for the FollowUpX system, enabling maintainable, scalable, and secure development.