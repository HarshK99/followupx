import { FastifyInstance } from 'fastify';

export default async (fastify: FastifyInstance) => {
  fastify.get('/organizations', async (request, reply) => {
    // TODO: Implement
    return { organizations: [] };
  });

  fastify.get('/organizations/:id', async (request, reply) => {
    // TODO: Implement
    return { organization: {} };
  });

  fastify.post('/organizations', async (request, reply) => {
    // TODO: Implement
    return { organization: {} };
  });

  fastify.put('/organizations/:id', async (request, reply) => {
    // TODO: Implement
    return { organization: {} };
  });

  fastify.delete('/organizations/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};