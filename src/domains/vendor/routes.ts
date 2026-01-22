import { FastifyInstance } from 'fastify';
import { authenticate, authorize } from '../../common/auth/middleware';
import { USER_ROLES } from '../../common/enums';
import { getVendorsHandler } from './services';

export default async (fastify: FastifyInstance) => {
  fastify.get('/vendors', {
    preHandler: [authenticate, authorize([USER_ROLES[0]])], // salesperson
    handler: getVendorsHandler,
  });

  fastify.get('/vendors/:id', async (request, reply) => {
    // TODO: Implement
    return { vendor: {} };
  });

  fastify.post('/vendors', async (request, reply) => {
    // TODO: Implement
    return { vendor: {} };
  });

  fastify.put('/vendors/:id', async (request, reply) => {
    // TODO: Implement
    return { vendor: {} };
  });

  fastify.delete('/vendors/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};