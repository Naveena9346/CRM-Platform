import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';

export async function getAuditLogs(req: Request, res: Response) {
  try {
    const logs = await prisma.auditLog.findMany({
      take: 50,
      include: {
        performedBy: { select: { id: true, firstName: true, lastName: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, logs, 'Audit logs retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch audit logs', 500);
  }
}

export async function getSystemSettings(req: Request, res: Response) {
  try {
    const settings = await prisma.systemSetting.findMany();
    return sendSuccess(res, settings, 'System settings retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch system settings', 500);
  }
}
