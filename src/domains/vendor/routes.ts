import { FastifyInstance } from 'fastify';
import { authenticate, authorize } from '../../common/auth/middleware';
import { USER_ROLES } from '../../common/enums';
import { getVendorsHandler, createVendorHandler } from './services';

export default async (fastify: FastifyInstance) => {
  // Get vendors
  fastify.get('/vendors', {
    preHandler: [authenticate, authorize([USER_ROLES[0], USER_ROLES[1]])],
    handler: getVendorsHandler,
  });

  // Create vendor
  fastify.post('/vendors', {
    preHandler: [authenticate, authorize([USER_ROLES[0], USER_ROLES[1]])],
    handler: createVendorHandler,
  });

  fastify.get('/vendors/:id', async (request, reply) => {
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