import { FastifyRequest, FastifyReply } from 'fastify';
import bcrypt from 'bcrypt';
import { prisma } from '../../common/config/prisma';
import { generateToken } from '../../common/auth/utils';
import { LoginRequestSchema } from './schemas';

export const loginHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const { phone_number, password } = LoginRequestSchema.parse(request.body);

  console.log('Login attempt:', { phone_number, password_length: password.length });

  const user = await prisma.user.findFirst({
    where: { phone_number, is_active: true },
  });

  console.log('User found:', user ? { id: user.id, name: user.name, phone_number: user.phone_number } : 'No user found');

  if (!user) {
    console.log('No user found with phone number:', phone_number);
    return reply.status(401).send({ error: 'Invalid credentials' });
  }

  console.log('Stored password hash:', user.password_hash.substring(0, 20) + '...');
  console.log('Attempting to compare password:', password.substring(0, 3) + '...');

  const passwordMatch = await bcrypt.compare(password, user.password_hash);
  console.log('Password match result:', passwordMatch);

  if (!passwordMatch) {
    console.log('Password does not match for user:', user.id);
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