import { FastifyInstance } from 'fastify';

export default async (fastify: FastifyInstance) => {
  fastify.get('/distributors', async (request, reply) => {
    // TODO: Implement
    return { distributors: [] };
  });

  fastify.get('/distributors/:id', async (request, reply) => {
    // TODO: Implement
    return { distributor: {} };
  });

  fastify.post('/distributors', async (request, reply) => {
    // TODO: Implement
    return { distributor: {} };
  });

  fastify.put('/distributors/:id', async (request, reply) => {
    // TODO: Implement
    return { distributor: {} };
  });

  fastify.delete('/distributors/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};