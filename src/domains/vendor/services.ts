// Vendor services
import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../common/config/prisma';

export const getVendorsHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;

  const vendors = await prisma.vendor.findMany({
    where: {
      distributor_id: authUser.distributorId,
      is_active: true,
    },
  });

  return { vendors };
};
export {};