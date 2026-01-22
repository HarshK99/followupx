import { FastifyInstance } from 'fastify';
import { authenticate, authorize } from '../../common/auth/middleware';
import { USER_ROLES } from '../../common/enums';
import { createVisitEventHandler } from './services';

export default async (fastify: FastifyInstance) => {
  fastify.post('/visit-events', {
    preHandler: [authenticate, authorize([USER_ROLES[0]])], // salesperson
    handler: createVisitEventHandler,
  });

  fastify.get('/visit-events', async (request, reply) => {
    // TODO: Implement
    return { visitEvents: [] };
  });

  fastify.get('/visit-events/:id', async (request, reply) => {
    // TODO: Implement
    return { visitEvent: {} };
  });

  fastify.put('/visit-events/:id', async (request, reply) => {
    // TODO: Implement
    return { visitEvent: {} };
  });

  fastify.delete('/visit-events/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};