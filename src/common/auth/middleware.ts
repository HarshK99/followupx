import '@fastify/jwt';
import { FastifyRequest, FastifyReply } from 'fastify';
import { UnauthorizedError, ForbiddenError } from '../errors';
import { UserRole } from '../enums';

export interface AuthUser {
  id: string;
  organizationId: string;
  role: UserRole;
}

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: AuthUser;
  }
}

export const authenticate = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    await request.jwtVerify();
    // Assuming JWT payload has user info
    const payload = request.user as any; // Adjust based on JWT structure
    request.authUser = {
      id: payload.id,
      organizationId: payload.organizationId,
      role: payload.role,
    };
  } catch (err) {
    throw new UnauthorizedError();
  }
};

export const authorize = (allowedRoles: UserRole[]) => {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!request.authUser) {
      throw new UnauthorizedError();
    }
    if (!allowedRoles.includes(request.authUser.role)) {
      throw new ForbiddenError();
    }
  };
};