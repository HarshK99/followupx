// Vendor Contact services
import { FastifyRequest, FastifyReply } from 'fastify';
import { createVendorContact, getVendorContacts, updateVendorContact, deleteVendorContact } from './repository';
import { CreateVendorContactRequestSchema, UpdateVendorContactRequestSchema } from './schemas';
import { prisma } from '../../common/config/prisma';
// Import auth middleware to ensure types are available
import '../../common/auth/middleware';

export const createVendorContactHandler = async (request: FastifyRequest<{ Params: { vendorId: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { vendorId } = request.params;
  const data = CreateVendorContactRequestSchema.parse(request.body);

  // Verify vendor belongs to user's organization
  const vendor = await prisma.vendor.findFirst({
    where: {
      id: vendorId,
      organization_id: authUser.organizationId,
    },
  });

  if (!vendor) {
    return reply.status(404).send({ error: 'Vendor not found' });
  }

  // If setting as primary, unset other primary contacts for this vendor
  if (data.is_primary) {
    await prisma.vendorContact.updateMany({
      where: { vendor_id: vendorId },
      data: { is_primary: false },
    });
  }

  const vendorContact = await createVendorContact({
    vendor_id: vendorId,
    name: data.name,
    phone: data.phone || null,
    role: data.role || null,
    is_primary: data.is_primary ?? false,
  });

  return { vendorContact };
};

export const getVendorContactsHandler = async (request: FastifyRequest<{ Params: { vendorId: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { vendorId } = request.params;

  // Verify vendor belongs to user's organization
  const vendor = await prisma.vendor.findFirst({
    where: {
      id: vendorId,
      organization_id: authUser.organizationId,
    },
  });

  if (!vendor) {
    return reply.status(404).send({ error: 'Vendor not found' });
  }

  const contacts = await getVendorContacts(vendorId);
  return { contacts };
};

export const updateVendorContactHandler = async (request: FastifyRequest<{ Params: { vendorId: string; contactId: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { vendorId, contactId } = request.params;
  const data = UpdateVendorContactRequestSchema.parse(request.body);

  // Verify vendor contact exists and belongs to user's organization
  const contact = await prisma.vendorContact.findFirst({
    where: {
      id: contactId,
      vendor: {
        id: vendorId,
        organization_id: authUser.organizationId,
      },
    },
  });

  if (!contact) {
    return reply.status(404).send({ error: 'Vendor contact not found' });
  }

  // If setting as primary, unset other primary contacts for this vendor
  if (data.is_primary) {
    await prisma.vendorContact.updateMany({
      where: {
        vendor_id: vendorId,
        id: { not: contactId }
      },
      data: { is_primary: false },
    });
  }

  // Build update data object with only defined values
  const updateData: any = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.phone !== undefined) updateData.phone = data.phone;
  if (data.role !== undefined) updateData.role = data.role;
  if (data.is_primary !== undefined) updateData.is_primary = data.is_primary;
  if (data.is_active !== undefined) updateData.is_active = data.is_active;

  const updatedContact = await updateVendorContact(contactId, updateData);
  return { vendorContact: updatedContact };
};

export const deleteVendorContactHandler = async (request: FastifyRequest<{ Params: { vendorId: string; contactId: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { vendorId, contactId } = request.params;

  // Verify vendor contact exists and belongs to user's organization
  const contact = await prisma.vendorContact.findFirst({
    where: {
      id: contactId,
      vendor: {
        id: vendorId,
        organization_id: authUser.organizationId,
      },
    },
  });

  if (!contact) {
    return reply.status(404).send({ error: 'Vendor contact not found' });
  }

  await deleteVendorContact(contactId);
  return { success: true };
};