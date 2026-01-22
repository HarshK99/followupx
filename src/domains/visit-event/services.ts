// VisitEvent services
import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../common/config/prisma';
import { CreateVisitEventRequestSchema } from './schemas';

export const createVisitEventHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const data = CreateVisitEventRequestSchema.parse(request.body);

  const visitEvent = await prisma.visitEvent.create({
    data: {
      organization_id: authUser.organizationId,
      vendor_id: data.vendor_id,
      salesperson_id: authUser.id,
      latitude: data.latitude ?? null,
      longitude: data.longitude ?? null,
      location_source: data.location_source,
    },
  });

  return { visitEvent };
};
export {};