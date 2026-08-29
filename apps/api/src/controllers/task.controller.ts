import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { TaskStatus } from '@crm/shared';

export async function getTasks(req: AuthenticatedRequest, res: Response) {
  try {
    const tasks = await prisma.task.findMany({
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
        creator: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { dueDate: 'asc' },
    });

    return sendSuccess(res, tasks, 'Tasks retrieved successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch tasks', 500);
  }
}

export async function createTask(req: AuthenticatedRequest, res: Response) {
  try {
    const { title, description, status, priority, dueDate, assignedToId, relatedEntityType, relatedEntityId } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: status || TaskStatus.PENDING,
        priority,
        dueDate: new Date(dueDate),
        assignedToId: assignedToId || req.user?.userId,
        creatorId: req.user!.userId,
        relatedEntityType,
        relatedEntityId,
      },
      include: {
        assignedTo: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return sendSuccess(res, task, 'Task created successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to create task', 500);
  }
}

export async function updateTaskStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updateData: any = { status };
    if (status === TaskStatus.COMPLETED) {
      updateData.completedAt = new Date();
    }

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
    });

    return sendSuccess(res, task, 'Task status updated');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to update task status', 500);
  }
}

export async function getActivities(req: Request, res: Response) {
  try {
    const activities = await prisma.activity.findMany({
      take: 20,
      include: {
        performedBy: { select: { id: true, firstName: true, lastName: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, activities, 'Activities timeline retrieved');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch activities', 500);
  }
}
