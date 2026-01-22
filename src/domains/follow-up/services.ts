// FollowUp services
import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../common/config/prisma';
import { CreateFollowUpRequestSchema, GetFollowUpsQuerySchema, AddOutcomeRequestSchema, RescheduleFollowUpRequestSchema } from './schemas';

export const createFollowUpHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const data = CreateFollowUpRequestSchema.parse(request.body);

  const followUp = await prisma.followUp.create({
    data: {
      organization_id: authUser.organizationId,
      vendor_id: data.vendor_id,
      visit_event_id: data.visit_event_id ?? null,
      created_by: authUser.id,
      assigned_to: authUser.id, // assume assigned to creator
      reason: data.reason,
      follow_up_date: new Date(data.follow_up_date),
      note: data.note ?? null,
    },
  });

  return { followUp };
};

export const getFollowUpsHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const query = GetFollowUpsQuerySchema.parse(request.query);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  let where: any = {
    organization_id: authUser.organizationId,
    status: 'open',
  };

  if (query.filter === 'today') {
    where.follow_up_date = {
      gte: today,
      lt: tomorrow,
    };
  } else if (query.filter === 'overdue') {
    where.follow_up_date = {
      lt: today,
    };
  } else if (query.filter === 'upcoming') {
    where.follow_up_date = {
      gte: tomorrow,
    };
  }

  const followUps = await prisma.followUp.findMany({
    where,
    include: {
      vendor: true,
      creator: true,
      assignee: true,
      visit_event: true,
    },
  });

  return { followUps };
};

export const addOutcomeHandler = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { id } = request.params;
  const data = AddOutcomeRequestSchema.parse(request.body);

  await prisma.$transaction(async (tx) => {
    const followUp = await tx.followUp.findUnique({
      where: { id },
    });

    if (!followUp || followUp.organization_id !== authUser.organizationId) {
      throw new Error('Follow-up not found');
    }

    await tx.followUpOutcome.create({
      data: {
        follow_up_id: id,
        outcome: data.outcome,
        outcome_note: data.outcome_note ?? null,
        next_follow_up_date: data.next_follow_up_date ? new Date(data.next_follow_up_date) : null,
      },
    });

    // Update follow-up status based on outcome
    let newStatus: 'open' | 'completed' | 'cancelled' = 'completed';
    if (data.outcome === 'postponed' && data.next_follow_up_date) {
      newStatus = 'open';
      await tx.followUp.update({
        where: { id },
        data: { follow_up_date: new Date(data.next_follow_up_date) },
      });
    }

    await tx.followUp.update({
      where: { id },
      data: { status: newStatus },
    });
  });

  return { success: true };
};

export const rescheduleFollowUpHandler = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  const authUser = request.authUser!;
  const { id } = request.params;
  const data = RescheduleFollowUpRequestSchema.parse(request.body);

  const followUp = await prisma.followUp.updateMany({
    where: {
      id,
      organization_id: authUser.organizationId,
    },
    data: {
      follow_up_date: new Date(data.follow_up_date),
    },
  });

  if (followUp.count === 0) {
    return reply.status(404).send({ error: 'Follow-up not found' });
  }

  return { success: true };
};
export {};