import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { SupportTicketStatus } from '@crm/shared';

export async function getTickets(req: Request, res: Response) {
  try {
    const tickets = await prisma.supportTicket.findMany({
      include: {
        customer: { select: { id: true, name: true } },
        contact: { select: { id: true, firstName: true, lastName: true, email: true } },
        assignedAgent: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, tickets, 'Support tickets retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch tickets', 500);
  }
}

export async function createTicket(req: AuthenticatedRequest, res: Response) {
  try {
    const { subject, description, priority, category, customerId, contactId, assignedAgentId } = req.body;

    const count = await prisma.supportTicket.count();
    const ticketNumber = `TCK-${1000 + count + 1}`;
    const slaDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24hr SLA

    const ticket = await prisma.supportTicket.create({
      data: {
        ticketNumber,
        subject,
        description,
        priority,
        category,
        customerId,
        contactId,
        assignedAgentId,
        slaDeadline,
        status: SupportTicketStatus.OPEN,
      },
      include: {
        customer: { select: { id: true, name: true } },
        assignedAgent: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return sendSuccess(res, ticket, 'Support ticket created', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create ticket', 500);
  }
}

export async function updateTicketStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updateData: any = { status };
    if (status === SupportTicketStatus.RESOLVED) {
      updateData.resolvedAt = new Date();
    } else if (status === SupportTicketStatus.CLOSED) {
      updateData.closedAt = new Date();
    }

    const ticket = await prisma.supportTicket.update({
      where: { id },
      data: updateData,
    });

    return sendSuccess(res, ticket, 'Ticket status updated');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to update ticket status', 500);
  }
}
