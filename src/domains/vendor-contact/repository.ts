// Vendor Contact repository
import { prisma } from '../../common/config/prisma';

export const createVendorContact = async (data: {
  vendor_id: string;
  name: string;
  phone?: string | null;
  role?: string | null;
  is_primary?: boolean;
}) => {
  return prisma.vendorContact.create({
    data: {
      vendor_id: data.vendor_id,
      name: data.name,
      phone: data.phone ?? null,
      role: data.role ?? null,
      is_primary: data.is_primary ?? false,
    },
  });
};

export const getVendorContacts = async (vendorId: string) => {
  return prisma.vendorContact.findMany({
    where: {
      vendor_id: vendorId,
      is_active: true,
    },
    orderBy: {
      is_primary: 'desc', // Primary contacts first
    },
  });
};

export const updateVendorContact = async (id: string, data: {
  name?: string;
  phone?: string | null;
  role?: string | null;
  is_primary?: boolean;
  is_active?: boolean;
}) => {
  const updateData: any = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.phone !== undefined) updateData.phone = data.phone;
  if (data.role !== undefined) updateData.role = data.role;
  if (data.is_primary !== undefined) updateData.is_primary = data.is_primary;
  if (data.is_active !== undefined) updateData.is_active = data.is_active;

  return prisma.vendorContact.update({
    where: { id },
    data: updateData,
  });
};

export const deleteVendorContact = async (id: string) => {
  return prisma.vendorContact.update({
    where: { id },
    data: { is_active: false },
  });
};