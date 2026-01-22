import { FastifyRequest, FastifyReply } from 'fastify';
import bcrypt from 'bcrypt';
import { prisma } from '../../common/config/prisma';
import { generateToken } from '../../common/auth/utils';
import { LoginRequestSchema } from './schemas';

export const loginHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const { phone_number, password } = LoginRequestSchema.parse(request.body);

  const user = await prisma.user.findFirst({
    where: { phone_number, is_active: true },
  });

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return reply.status(401).send({ error: 'Invalid credentials' });
  }

  // Update last login timestamp
  await prisma.user.update({
    where: { id: user.id },
    data: { last_login_at: new Date() },
  });

  const token = generateToken({
    id: user.id,
    organizationId: user.organization_id,
    role: user.role,
  });

  return { token, user: { id: user.id, name: user.name, role: user.role } };
};