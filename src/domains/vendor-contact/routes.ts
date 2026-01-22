import { FastifyInstance } from 'fastify';
import { authenticate, authorize } from '../../common/auth/middleware';
import { USER_ROLES } from '../../common/enums';
import {
  createVendorContactHandler,
  getVendorContactsHandler,
  updateVendorContactHandler,
  deleteVendorContactHandler,
} from './services';

export default async (fastify: FastifyInstance) => {
  // All vendor contact routes require authentication
  fastify.addHook('preHandler', authenticate);

  // Create vendor contact
  fastify.post('/vendors/:vendorId/contacts', {
    preHandler: authorize([USER_ROLES[0], USER_ROLES[1]]),
    handler: createVendorContactHandler,
  });

  // Get vendor contacts
  fastify.get('/vendors/:vendorId/contacts', {
    preHandler: authorize([USER_ROLES[0], USER_ROLES[1]]),
    handler: getVendorContactsHandler,
  });

  // Update vendor contact
  fastify.put('/vendors/:vendorId/contacts/:contactId', {
    preHandler: authorize([USER_ROLES[0], USER_ROLES[1]]),
    handler: updateVendorContactHandler,
  });

  // Delete vendor contact (soft delete)
  fastify.delete('/vendors/:vendorId/contacts/:contactId', {
    preHandler: authorize([USER_ROLES[1]]), // Only managers can delete
    handler: deleteVendorContactHandler,
  });
};