import { FastifyInstance } from 'fastify';
import { authenticate, authorize } from '../../common/auth/middleware';
import { USER_ROLES } from '../../common/enums';
import { createFollowUpHandler, getFollowUpsHandler, addOutcomeHandler, rescheduleFollowUpHandler } from './services';

export default async (fastify: FastifyInstance) => {
  fastify.post('/follow-ups', {
    preHandler: [authenticate, authorize([USER_ROLES[0]])], // salesperson
    handler: createFollowUpHandler,
  });

  fastify.get('/follow-ups', {
    preHandler: [authenticate, authorize([USER_ROLES[1]])], // sales_manager
    handler: getFollowUpsHandler,
  });

  fastify.post('/follow-ups/:id/outcome', {
    preHandler: [authenticate, authorize([USER_ROLES[1]])], // sales_manager
    handler: addOutcomeHandler,
  });

  fastify.patch('/follow-ups/:id/reschedule', {
    preHandler: [authenticate, authorize([USER_ROLES[1]])], // sales_manager
    handler: rescheduleFollowUpHandler,
  });

  fastify.get('/follow-ups/:id', async (request, reply) => {
    // TODO: Implement
    return { followUp: {} };
  });

  fastify.put('/follow-ups/:id', async (request, reply) => {
    // TODO: Implement
    return { followUp: {} };
  });

  fastify.delete('/follow-ups/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};