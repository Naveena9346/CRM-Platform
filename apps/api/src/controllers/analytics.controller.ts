import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { CustomerStatus, DealStage, LeadStatus, SupportTicketStatus, TaskStatus } from '@crm/shared';

export async function getDashboardOverview(req: Request, res: Response) {
  try {
    const [
      totalCustomers,
      totalLeads,
      newLeads,
      activeDealsCount,
      deals,
      pendingTasksCount,
      openTicketsCount,
      totalCampaignsCount,
    ] = await Promise.all([
      prisma.customer.count({ where: { status: CustomerStatus.ACTIVE } }),
      prisma.lead.count(),
      prisma.lead.count({ where: { status: LeadStatus.NEW } }),
      prisma.deal.count({
        where: {
          stage: {
            notIn: [DealStage.CLOSED_WON, DealStage.CLOSED_LOST],
          },
        },
      }),
      prisma.deal.findMany({ select: { amount: true, probability: true, stage: true } }),
      prisma.task.count({ where: { status: TaskStatus.PENDING } }),
      prisma.supportTicket.count({
        where: {
          status: { in: [SupportTicketStatus.OPEN, SupportTicketStatus.IN_PROGRESS] },
        },
      }),
      prisma.campaign.count(),
    ]);

    // Pipeline calculations
    const totalPipelineValue = deals.reduce((sum, deal) => sum + deal.amount, 0);
    const weightedRevenueForecast = deals.reduce(
      (sum, deal) => sum + (deal.amount * deal.probability) / 100,
      0
    );
    const wonDealsValue = deals
      .filter((deal) => deal.stage === DealStage.CLOSED_WON)
      .reduce((sum, deal) => sum + deal.amount, 0);

    // Conversion rate
    const convertedLeads = await prisma.lead.count({ where: { status: LeadStatus.CONVERTED } });
    const leadConversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0;

    const metrics = {
      totalCustomers,
      totalLeads,
      newLeads,
      activeDealsCount,
      totalPipelineValue,
      weightedRevenueForecast,
      wonDealsValue,
      leadConversionRate: `${leadConversionRate}%`,
      pendingTasksCount,
      openTicketsCount,
      totalCampaignsCount,
    };

    return sendSuccess(res, metrics, 'Dashboard overview metrics calculated successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to calculate analytics metrics', 500);
  }
}

export async function getSalesForecast(req: Request, res: Response) {
  try {
    const dealsByStage = await prisma.deal.groupBy({
      by: ['stage'],
      _sum: { amount: true },
      _count: { id: true },
    });

    return sendSuccess(res, dealsByStage, 'Sales forecast grouped by stage');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch sales forecast', 500);
  }
}
