import { FastifyInstance } from 'fastify';
import { loginHandler } from './services';

export default async (fastify: FastifyInstance) => {
  fastify.post('/auth/login', loginHandler);
};