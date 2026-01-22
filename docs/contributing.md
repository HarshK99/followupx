# Contributing

Development guidelines and standards for FollowUpX backend.

## Development Setup

Follow the [Getting Started](./getting-started.md) guide to set up your development environment.

## Code Standards

### TypeScript Guidelines

- **Strict Mode**: All strict TypeScript checks enabled
- **No Any**: Never use `any` type - use proper types
- **Interfaces**: Prefer interfaces over type aliases for objects
- **Enums**: Use string enums for type safety
- **Generics**: Use generics for reusable components

### Code Style

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  role: UserRole;
}

async function createUser(data: CreateUserInput): Promise<User> {
  // Implementation
}

// ❌ Bad
function createUser(data: any): any {
  // Implementation
}
```

### Naming Conventions

- **Files**: `kebab-case.ts` (e.g., `user-service.ts`)
- **Classes/Interfaces**: `PascalCase` (e.g., `UserService`)
- **Variables/Functions**: `camelCase` (e.g., `createUser`)
- **Constants**: `SCREAMING_SNAKE_CASE` (e.g., `DEFAULT_PORT`)
- **Enums**: `PascalCase` (e.g., `UserRole`)

## Project Structure

### Domain Organization

Each domain must follow this structure:

```
src/domains/{domain-name}/
├── index.ts          # Public exports
├── routes.ts         # HTTP routes
├── services.ts       # Business logic
├── repository.ts     # Data access
└── schemas.ts        # Validation schemas
```

### File Responsibilities

- **routes.ts**: HTTP handling only (status codes, response formatting)
- **services.ts**: Business logic, validation, orchestration
- **repository.ts**: Database queries, data transformation
- **schemas.ts**: Request/response validation schemas

## API Design Guidelines

### RESTful Conventions

- Use appropriate HTTP methods: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- Resource-based URLs: `/api/users`, `/api/users/:id`
- Consistent response formats
- Proper HTTP status codes

### Response Format

```typescript
// Success responses
return { data: result };

// Error responses
throw new ValidationError('Invalid input');

// Collections
return { items: results, total: count };
```

### Error Handling

- Use custom error classes from `common/errors`
- Provide meaningful error messages
- Log errors with context but never sensitive data
- Return appropriate HTTP status codes

## Database Guidelines

### Schema Design

- Use CUID for primary keys: `id String @id @default(cuid())`
- Foreign keys with CASCADE deletes where appropriate
- Use enums for controlled vocabularies
- Add appropriate indexes for query performance

### Migrations

```bash
# Update schema
# Edit prisma/schema.prisma

# Generate client
npm run prisma:generate

# Push changes (safe for production)
npm run prisma:db:push

# Reset if needed (development only)
npm run prisma:db:push -- --force-reset
```

### Query Best Practices

```typescript
// ✅ Good: Scoped queries
const users = await prisma.user.findMany({
  where: { distributor_id: distributorId, is_active: true },
  include: { role: true }
});

// ❌ Bad: Unscoped queries
const users = await prisma.user.findMany();
```

## Testing Guidelines

### Unit Tests (Planned)

```typescript
// Service testing
describe('UserService', () => {
  it('should create user with valid data', async () => {
    // Test implementation
  });
});
```

### Integration Tests (Planned)

```typescript
// API testing
describe('POST /api/users', () => {
  it('should create user and return 201', async () => {
    // Test implementation
  });
});
```

### Test Data

- Use factories for test data creation
- Clean up after tests
- Use realistic test data

## Security Guidelines

### Authentication

- JWT tokens expire within reasonable time (1 hour)
- Passwords hashed with bcrypt (salt rounds: 10)
- No sensitive data in logs

### Authorization

- Check permissions at route level
- Scope data access by distributor
- Validate user ownership of resources

### Input Validation

- Validate all inputs with Zod schemas
- Sanitize user inputs
- Use parameterized queries (automatic with Prisma)

## Performance Guidelines

### Database Queries

- Use `select` to limit returned fields
- Use `where` clauses to filter at database level
- Include only necessary relations
- Monitor query performance

### API Performance

- Implement pagination for large datasets
- Use appropriate caching strategies
- Minimize response payload size
- Handle slow operations asynchronously

## Git Workflow

### Branch Strategy

```bash
# Feature development
git checkout -b feature/user-registration
# Make changes
git commit -m "feat: add user registration endpoint"
git push origin feature/user-registration

# Bug fixes
git checkout -b fix/login-validation
# Make changes
git commit -m "fix: validate email format in login"
git push origin fix/login-validation
```

### Commit Messages

Follow conventional commits:

```
feat: add user registration API
fix: resolve login validation bug
docs: update API documentation
refactor: simplify user service logic
test: add unit tests for auth service
```

### Pull Requests

- Create PR against `main` branch
- Add descriptive title and description
- Reference related issues
- Request review from team members
- Ensure CI checks pass

## Documentation

### Code Documentation

```typescript
/**
 * Creates a new user with the provided data
 * @param data - User creation data
 * @returns Promise<User> - Created user object
 * @throws ValidationError if data is invalid
 */
async function createUser(data: CreateUserInput): Promise<User> {
  // Implementation
}
```

### API Documentation

- Update `docs/api-reference.md` for new endpoints
- Add request/response examples
- Document error conditions
- Update Postman collection

## Code Review Checklist

### Before Submitting
- [ ] Code compiles without errors
- [ ] All TypeScript strict checks pass
- [ ] Tests pass (when implemented)
- [ ] Code follows style guidelines
- [ ] No console.log statements
- [ ] Sensitive data not logged

### During Review
- [ ] Business logic is correct
- [ ] Error handling is appropriate
- [ ] Security considerations addressed
- [ ] Performance implications considered
- [ ] Code is maintainable and readable

## Release Process

### Version Bumping

Follow semantic versioning:
- **MAJOR**: Breaking changes
- **MINOR**: New features
- **PATCH**: Bug fixes

### Deployment Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Database migrations tested
- [ ] Environment variables documented
- [ ] Rollback plan prepared

## Support

### Getting Help

- Check existing documentation first
- Search GitHub issues for similar problems
- Create detailed issue with reproduction steps
- Tag appropriate team members

### Reporting Issues

When reporting bugs:
1. **Title**: Clear, descriptive title
2. **Description**: Steps to reproduce
3. **Expected**: What should happen
4. **Actual**: What actually happens
5. **Environment**: Node version, OS, etc.
6. **Logs**: Relevant error logs

This contributing guide ensures consistent, high-quality development across the FollowUpX backend project.