# Deployment

Production deployment guide for FollowUpX backend.

## Deployment Options

### 1. Vercel (Recommended)

#### Setup
1. Connect GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard:
   ```
   DATABASE_URL=postgresql://...
   JWT_SECRET=your-production-secret
   NODE_ENV=production
   ```
3. Deploy automatically on git push

#### Vercel Configuration
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "dist/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "dist/server.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### 2. Railway

#### Setup
1. Connect GitHub repository
2. Add PostgreSQL database
3. Set environment variables
4. Automatic deployments on push

### 3. Heroku

#### Setup
1. Create Heroku app
2. Add PostgreSQL add-on
3. Set environment variables
4. Deploy via git push

#### Heroku Configuration
Create `Procfile`:
```
web: npm start
```

### 4. Docker Deployment

#### Dockerfile
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

#### Docker Compose (with PostgreSQL)
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/followupx
      - JWT_SECRET=your-secret-key
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=followupx
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

## Environment Configuration

### Production Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname?sslmode=require

# Authentication
JWT_SECRET=your-super-secure-random-jwt-secret-here

# Application
NODE_ENV=production
PORT=3001

# Optional: Logging
LOG_LEVEL=info
```

### Security Best Practices

1. **JWT Secret**: Use a long, random string (256+ bits)
2. **Database URL**: Never commit to version control
3. **SSL**: Always use `sslmode=require` for production databases
4. **Environment Isolation**: Separate databases for dev/staging/prod

## Database Setup

### Production Database

1. **Neon PostgreSQL** (Recommended):
   - Create project on Neon
   - Get connection string
   - Enable connection pooling for better performance

2. **AWS RDS PostgreSQL**:
   - Create RDS instance
   - Configure security groups
   - Enable backups and monitoring

3. **Google Cloud SQL**:
   - Create PostgreSQL instance
   - Configure networking
   - Set up automated backups

### Database Migration

For production deployments:

```bash
# Generate Prisma client
npm run prisma:generate

# Push schema changes (safe for production)
npm run prisma:db:push

# Optional: Seed production data
npm run db:seed
```

## Build Process

### Production Build

```bash
# Install dependencies
npm ci

# Generate Prisma client
npm run prisma:generate

# Build TypeScript
npm run build

# Start production server
npm start
```

### Build Optimization

- **Minification**: Enabled in production builds
- **Source Maps**: Disabled for security
- **Tree Shaking**: Automatic with TypeScript
- **Bundle Analysis**: Use `npm run build` to check bundle size

## Monitoring & Logging

### Application Monitoring

```typescript
// Add to app.ts for basic monitoring
app.register(require('fastify-metrics'), {
  endpoint: '/metrics'
});
```

### Logging

```typescript
// Production logging
const app = Fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    serializers: {
      req: (req) => ({
        method: req.method,
        url: req.url,
        userAgent: req.headers['user-agent']
      })
    }
  }
});
```

### Health Checks

The `/health` endpoint is available for:
- Load balancer health checks
- Container orchestration
- Monitoring systems

## Performance Optimization

### Database Optimization

1. **Connection Pooling**: Neon handles this automatically
2. **Query Optimization**: Use `EXPLAIN ANALYZE` for slow queries
3. **Indexing**: Monitor and add indexes as needed
4. **Caching**: Implement Redis for session/frequent data

### Application Optimization

1. **Compression**: Enable gzip compression
2. **Rate Limiting**: Implement request rate limiting
3. **Caching**: Add response caching for static data
4. **CDN**: Use CDN for static assets (if any)

## Security Checklist

### Pre-Deployment
- [ ] Environment variables configured
- [ ] Database SSL enabled
- [ ] JWT secret is strong and random
- [ ] CORS configured for allowed origins
- [ ] Rate limiting implemented
- [ ] Input validation active
- [ ] Error messages don't leak sensitive data

### Runtime Security
- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] Database queries parameterized
- [ ] Passwords hashed
- [ ] Session management secure
- [ ] Audit logging enabled

## Backup & Recovery

### Database Backups

**Neon PostgreSQL**:
- Automatic daily backups
- Point-in-time recovery
- Branching for testing

**Manual Backup**:
```bash
# Export database
pg_dump "$DATABASE_URL" > backup.sql

# Restore database
psql "$DATABASE_URL" < backup.sql
```

### Application Backups

- **Code**: Version controlled in Git
- **Configuration**: Environment variables documented
- **Assets**: Static files backed up

## Scaling

### Horizontal Scaling

1. **Stateless Design**: Application is stateless, easy to scale
2. **Load Balancing**: Use multiple instances behind a load balancer
3. **Session Storage**: JWT tokens don't require server-side storage

### Database Scaling

1. **Read Replicas**: Add read replicas for analytics
2. **Connection Pooling**: Neon handles connection pooling
3. **Sharding**: Ready for distributor-based sharding

### Monitoring Scale

1. **Application Metrics**: Response times, error rates
2. **Database Metrics**: Query performance, connection counts
3. **Infrastructure**: CPU, memory, disk usage

## Rollback Strategy

### Quick Rollback
```bash
# Deploy previous version
git checkout previous-commit-hash
npm run build
npm start
```

### Database Rollback
```bash
# If schema changes need rollback
npm run prisma:db:push -- --force-reset
# Then restore from backup
```

## Maintenance

### Regular Tasks
- **Dependency Updates**: `npm audit` and `npm update`
- **Database Maintenance**: Monitor query performance
- **Log Rotation**: Implement log rotation
- **Security Patches**: Apply security updates promptly

### Monitoring Alerts
- Application downtime
- High error rates
- Database connection issues
- Performance degradation

This deployment guide ensures FollowUpX can be reliably deployed to production with proper security, monitoring, and scalability considerations.