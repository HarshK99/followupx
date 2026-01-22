import Fastify from 'fastify';
import { CONFIG } from './common/config';
import { authenticate } from './common/auth/middleware';

// Import domain routes
import organizationRoutes from './domains/organization/routes';
import userRoutes from './domains/user/routes';
import vendorRoutes from './domains/vendor/routes';
import vendorContactRoutes from './domains/vendor-contact/routes';
import visitEventRoutes from './domains/visit-event/routes';
import followUpRoutes from './domains/follow-up/routes';
import followUpOutcomeRoutes from './domains/follow-up-outcome/routes';
import authRoutes from './domains/auth/routes';

const app = Fastify({
  logger: true,
});

// Register JWT
app.register(require('@fastify/jwt'), {
  secret: CONFIG.JWT_SECRET,
});

// Health check
app.get('/health', async (request, reply) => {
  return { status: 'ok' };
});

// Register domain routes
app.register(authRoutes);
app.register(organizationRoutes, { prefix: '/api' });
app.register(userRoutes, { prefix: '/api' });
app.register(vendorRoutes, { prefix: '/api' });
app.register(vendorContactRoutes, { prefix: '/api' });
app.register(visitEventRoutes, { prefix: '/api' });
app.register(followUpRoutes, { prefix: '/api' });
app.register(followUpOutcomeRoutes, { prefix: '/api' });

// Global error handler
app.setErrorHandler((error, request, reply) => {
  app.log.error(error);
  reply.status(error.statusCode || 500).send({ error: error.message });
});

export default app;