// Vendor services
import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../common/config/prisma';
import { CreateVendorRequestSchema } from './schemas';

export const createVendorHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const data = CreateVendorRequestSchema.parse(request.body);

  // Create vendor
  const vendor = await prisma.vendor.create({
    data: {
      organization_id: authUser.organizationId,
      name: data.name,
      phone: data.phone || null,
      gst_number: data.gst_number || null,
      external_ref: data.external_ref || null,
      area: data.area || null,
      city: data.city || null,
      state: data.state || null,
      latitude: data.latitude || null,
      longitude: data.longitude || null,
    },
  });

  // If phone is provided, create a primary vendor contact
  if (data.phone) {
    await prisma.vendorContact.create({
      data: {
        vendor_id: vendor.id,
        name: data.name, // Use vendor name as contact name
        phone: data.phone,
        role: 'primary',
        is_primary: true,
      },
    });
  }

  return { vendor };
};

export const getVendorsHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;

  const vendors = await prisma.vendor.findMany({
    where: {
      organization_id: authUser.organizationId,
      is_active: true,
    },
    include: {
      contacts: {
        where: { is_active: true },
        orderBy: { is_primary: 'desc' },
      },
    },
  });

  return { vendors };
};