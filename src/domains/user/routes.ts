import { FastifyInstance } from 'fastify';

export default async (fastify: FastifyInstance) => {
  fastify.get('/users', async (request, reply) => {
    // TODO: Implement
    return { users: [] };
  });

  fastify.get('/users/:id', async (request, reply) => {
    // TODO: Implement
    return { user: {} };
  });

  fastify.post('/users', async (request, reply) => {
    // TODO: Implement
    return { user: {} };
  });

  fastify.put('/users/:id', async (request, reply) => {
    // TODO: Implement
    return { user: {} };
  });

  fastify.delete('/users/:id', async (request, reply) => {
    // TODO: Implement
    return { success: true };
  });
};