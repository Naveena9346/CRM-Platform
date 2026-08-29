import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { DealStage } from '@crm/shared';

export async function getDeals(req: Request, res: Response) {
  try {
    const deals = await prisma.deal.findMany({
      include: {
        customer: { select: { id: true, name: true } },
        contact: { select: { id: true, firstName: true, lastName: true, email: true } },
        owner: { select: { id: true, firstName: true, lastName: true, email: true } },
        pipelineStage: true,
      },
      orderBy: { expectedCloseDate: 'asc' },
    });

    return sendSuccess(res, deals, 'Deals retrieved successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch deals', 500);
  }
}

export async function getPipelineKanban(req: Request, res: Response) {
  try {
    const stages = await prisma.pipelineStage.findMany({
      orderBy: { order: 'asc' },
      include: {
        deals: {
          include: {
            customer: { select: { id: true, name: true } },
            owner: { select: { id: true, firstName: true, lastName: true } },
          },
        },
      },
    });

    const pipelineSummary = stages.map((stage) => {
      const stageDeals = stage.deals;
      const totalAmount = stageDeals.reduce((sum, deal) => sum + deal.amount, 0);
      const weightedAmount = stageDeals.reduce((sum, deal) => sum + (deal.amount * deal.probability) / 100, 0);

      return {
        stageId: stage.id,
        stageName: stage.name,
        stageKey: stage.stageKey,
        order: stage.order,
        defaultProbability: stage.defaultProbability,
        dealsCount: stageDeals.length,
        totalAmount,
        weightedAmount,
        deals: stageDeals,
      };
    });

    return sendSuccess(res, pipelineSummary, 'Sales pipeline Kanban retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch pipeline Kanban', 500);
  }
}

export async function createDeal(req: AuthenticatedRequest, res: Response) {
  try {
    const { title, amount, stage, probability, expectedCloseDate, customerId, contactId, ownerId, notes } = req.body;

    // Find default pipeline stage for this stage enum
    const pipelineStage = await prisma.pipelineStage.findUnique({
      where: { stageKey: stage || DealStage.PROSPECTING },
    });

    const deal = await prisma.deal.create({
      data: {
        title,
        amount,
        stage: stage || DealStage.PROSPECTING,
        probability: probability ?? (pipelineStage ? pipelineStage.defaultProbability : 20),
        expectedCloseDate: new Date(expectedCloseDate),
        customerId,
        contactId,
        pipelineStageId: pipelineStage?.id,
        ownerId: ownerId || req.user?.userId,
        notes,
      },
      include: {
        customer: { select: { id: true, name: true } },
        owner: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return sendSuccess(res, deal, 'Deal created successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create deal', 500);
  }
}

export async function updateDealStage(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { stage, probability } = req.body;

    const pipelineStage = await prisma.pipelineStage.findUnique({
      where: { stageKey: stage },
    });

    const updateData: any = {
      stage,
      probability: probability ?? (pipelineStage ? pipelineStage.defaultProbability : 50),
      pipelineStageId: pipelineStage?.id,
    };

    if (stage === DealStage.CLOSED_WON || stage === DealStage.CLOSED_LOST) {
      updateData.actualCloseDate = new Date();
    }

    const updatedDeal = await prisma.deal.update({
      where: { id },
      data: updateData,
      include: {
        customer: true,
        owner: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return sendSuccess(res, updatedDeal, 'Deal stage updated successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to update deal stage', 500);
  }
}

export async function deleteDeal(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.deal.delete({ where: { id } });
    return sendSuccess(res, null, 'Deal deleted successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to delete deal', 500);
  }
}
