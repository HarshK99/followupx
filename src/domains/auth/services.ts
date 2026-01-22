import { FastifyRequest, FastifyReply } from 'fastify';
import bcrypt from 'bcrypt';
import { prisma } from '../../common/config/prisma';
import { generateToken } from '../../common/auth/utils';
import { LoginRequestSchema } from './schemas';

export const loginHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const { name, password } = LoginRequestSchema.parse(request.body);

  const user = await prisma.user.findFirst({
    where: { name, is_active: true },
  });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return reply.status(401).send({ error: 'Invalid credentials' });
  }

  const token = generateToken({
    id: user.id,
    distributorId: user.distributor_id,
    role: user.role,
  });

  return { token, user: { id: user.id, name: user.name, role: user.role } };
};