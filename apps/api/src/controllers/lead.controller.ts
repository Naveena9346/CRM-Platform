import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { CustomerStatus, DealStage, LeadStatus } from '@crm/shared';

export async function getLeads(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || '';
    const status = req.query.status as string;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { companyName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (status) {
      where.status = status;
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        skip,
        take: limit,
        include: {
          assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.lead.count({ where }),
    ]);

    return sendSuccess(res, {
      data: leads,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    }, 'Leads retrieved successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch leads', 500);
  }
}

export async function createLead(req: AuthenticatedRequest, res: Response) {
  try {
    const { title, firstName, lastName, email, phone, companyName, source, status, score, assignedToId, notes } = req.body;

    const lead = await prisma.lead.create({
      data: {
        title,
        firstName,
        lastName,
        email,
        phone,
        companyName,
        source,
        status: status || LeadStatus.NEW,
        score: score || 10,
        assignedToId: assignedToId || req.user?.userId,
        notes,
      },
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });

    return sendSuccess(res, lead, 'Lead created successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create lead', 500);
  }
}

export async function updateLead(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const lead = await prisma.lead.update({
      where: { id },
      data: updateData,
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });

    return sendSuccess(res, lead, 'Lead updated successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to update lead', 500);
  }
}

export async function convertLeadToCustomer(req: AuthenticatedRequest, res: Response) {
  try {
    const { id } = req.params;
    const { createDeal, dealTitle, dealAmount } = req.body;

    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) {
      return sendError(res, 'Lead not found', 404, 'NOT_FOUND');
    }

    if (lead.status === LeadStatus.CONVERTED) {
      return sendError(res, 'Lead has already been converted', 400, 'ALREADY_CONVERTED');
    }

    // 1. Create or fetch Company if provided
    let companyId: string | undefined;
    if (lead.companyName) {
      const company = await prisma.company.create({
        data: {
          name: lead.companyName,
          phone: lead.phone,
        },
      });
      companyId = company.id;
    }

    // 2. Create Customer
    const customer = await prisma.customer.create({
      data: {
        name: lead.companyName || `${lead.firstName} ${lead.lastName}`,
        companyId,
        accountOwnerId: lead.assignedToId || req.user!.userId,
        status: CustomerStatus.ACTIVE,
        lifetimeValue: dealAmount || 0,
      },
    });

    // 3. Create Contact
    const contact = await prisma.contact.create({
      data: {
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        phone: lead.phone,
        companyId,
        customerId: customer.id,
        isPrimary: true,
      },
    });

    // 4. Optionally Create Deal
    let deal = null;
    if (createDeal) {
      deal = await prisma.deal.create({
        data: {
          title: dealTitle || `${lead.title} - Deal`,
          amount: dealAmount || 10000,
          stage: DealStage.PROSPECTING,
          probability: 20,
          expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          customerId: customer.id,
          contactId: contact.id,
          ownerId: lead.assignedToId || req.user!.userId,
        },
      });
    }

    // 5. Update Lead Status to CONVERTED
    const updatedLead = await prisma.lead.update({
      where: { id },
      data: {
        status: LeadStatus.CONVERTED,
        convertedCustomerId: customer.id,
      },
    });

    return sendSuccess(
      res,
      { lead: updatedLead, customer, contact, deal },
      'Lead successfully converted to Customer and Contact'
    );
  } catch (error: any) {
    return sendError(res, error.message || 'Lead conversion failed', 500);
  }
}

export async function deleteLead(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.lead.delete({ where: { id } });
    return sendSuccess(res, null, 'Lead deleted successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to delete lead', 500);
  }
}
