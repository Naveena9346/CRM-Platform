import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export async function getCampaigns(req: Request, res: Response) {
  try {
    const campaigns = await prisma.campaign.findMany({
      include: {
        creator: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, campaigns, 'Campaigns retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch campaigns', 500);
  }
}

export async function createCampaign(req: AuthenticatedRequest, res: Response) {
  try {
    const { name, subject, type, status, budget, targetSegment } = req.body;

    const campaign = await prisma.campaign.create({
      data: {
        name,
        subject,
        type: type || 'EMAIL',
        status,
        budget: budget || 0,
        targetSegment,
        creatorId: req.user!.userId,
      },
      include: {
        creator: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return sendSuccess(res, campaign, 'Campaign created', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create campaign', 500);
  }
}
