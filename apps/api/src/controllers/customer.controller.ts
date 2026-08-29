import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export async function getCustomers(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || '';
    const skip = (page - 1) * limit;

    const where: any = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { industry: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: limit,
        include: {
          company: true,
          accountOwner: { select: { id: true, firstName: true, lastName: true, email: true } },
          contacts: true,
          _count: { select: { deals: true, supportTickets: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.customer.count({ where }),
    ]);

    return sendSuccess(res, {
      data: customers,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    }, 'Customers retrieved successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch customers', 500);
  }
}

export async function getCustomerById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        company: true,
        accountOwner: { select: { id: true, firstName: true, lastName: true, email: true } },
        contacts: true,
        deals: { include: { owner: { select: { firstName: true, lastName: true } } } },
        supportTickets: true,
      },
    });

    if (!customer) {
      return sendError(res, 'Customer not found', 404, 'NOT_FOUND');
    }

    return sendSuccess(res, customer, 'Customer detail retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch customer', 500);
  }
}

export async function createCustomer(req: AuthenticatedRequest, res: Response) {
  try {
    const { name, companyId, accountOwnerId, status, lifetimeValue, industry } = req.body;

    const customer = await prisma.customer.create({
      data: {
        name,
        companyId,
        accountOwnerId: accountOwnerId || req.user?.userId,
        status,
        lifetimeValue: lifetimeValue || 0,
        industry,
      },
      include: {
        company: true,
        accountOwner: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });

    return sendSuccess(res, customer, 'Customer created successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create customer', 500);
  }
}

export async function updateCustomer(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const customer = await prisma.customer.update({
      where: { id },
      data: updateData,
      include: {
        company: true,
        accountOwner: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });

    return sendSuccess(res, customer, 'Customer updated successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to update customer', 500);
  }
}

export async function deleteCustomer(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.customer.delete({ where: { id } });
    return sendSuccess(res, null, 'Customer deleted successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to delete customer', 500);
  }
}

// Contacts Management
export async function createContact(req: Request, res: Response) {
  try {
    const { firstName, lastName, email, phone, jobTitle, companyId, customerId, isPrimary } = req.body;

    const contact = await prisma.contact.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        jobTitle,
        companyId,
        customerId,
        isPrimary: isPrimary || false,
      },
    });

    return sendSuccess(res, contact, 'Contact created successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create contact', 500);
  }
}

export async function listContacts(req: Request, res: Response) {
  try {
    const contacts = await prisma.contact.findMany({
      include: {
        company: true,
        customer: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return sendSuccess(res, contacts, 'Contacts retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to list contacts', 500);
  }
}
