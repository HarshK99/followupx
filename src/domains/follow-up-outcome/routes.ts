import { FastifyInstance } from 'fastify';

export default async (fastify: FastifyInstance) => {
  fastify.get('/follow-up-outcomes', async (request, reply) => {
    // TODO: Implement
    return { followUpOutcomes: [] };
  });

  fastify.get('/follow-up-outcomes/:id', async (request, reply) => {
    // TODO: Implement
    return { followUpOutcome: {} };
  });

  fastify.post('/follow-up-outcomes', async (request, reply) => {
    // TODO: Implement
    return { followUpOutcome: {} };
  });

  fastify.put('/follow-up-outcomes/:id', async (request, reply) => {
    // TODO: Implement
    return { followUpOutcome: {} };
  });

  fastify.delete('/follow-up-outcomes/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};