import { Request, Response } from 'express';
import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/password';
import { signJwtToken } from '../utils/jwt';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { UserRole } from '@crm/shared';

export async function registerUser(req: Request, res: Response) {
  try {
    const { email, password, firstName, lastName, role, phoneNumber, department } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return sendError(res, 'A user account with this email already exists', 400, 'USER_EXISTS');
    }

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        email,
        passwordHash,
        firstName,
        lastName,
        role: role || UserRole.SALES_REPRESENTATIVE,
        phoneNumber,
        department,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        department: true,
        phoneNumber: true,
        isActive: true,
        createdAt: true,
      },
    });

    const token = signJwtToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role as UserRole,
    });

    return sendSuccess(res, { user: newUser, token }, 'User registered successfully', 201);
  } catch (error: any) {
    return sendError(res, error.message || 'Registration failed', 500, 'REGISTRATION_ERROR');
  }
}

export async function loginUser(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return sendError(res, 'Invalid credentials provided', 401, 'INVALID_CREDENTIALS');
    }

    if (!user.isActive) {
      return sendError(res, 'This user account has been deactivated', 403, 'ACCOUNT_DEACTIVATED');
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return sendError(res, 'Invalid credentials provided', 401, 'INVALID_CREDENTIALS');
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const token = signJwtToken({
      userId: user.id,
      email: user.email,
      role: user.role as UserRole,
    });

    const userProfile = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      department: user.department,
      phoneNumber: user.phoneNumber,
      lastLoginAt: new Date(),
    };

    return sendSuccess(res, { user: userProfile, token }, 'Login successful');
  } catch (error: any) {
    return sendError(res, error.message || 'Login failed', 500, 'LOGIN_ERROR');
  }
}

export async function getAuthenticatedUser(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return sendError(res, 'Unauthenticated', 401, 'UNAUTHORIZED');
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        department: true,
        phoneNumber: true,
        avatarUrl: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
    });

    if (!user) {
      return sendError(res, 'User profile not found', 404, 'NOT_FOUND');
    }

    return sendSuccess(res, user, 'User profile fetched');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to fetch user', 500, 'SERVER_ERROR');
  }
}

export async function listAllUsers(req: AuthenticatedRequest, res: Response) {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        department: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(res, users, 'Users retrieved successfully');
  } catch (error: any) {
    return sendError(res, error.message || 'Failed to list users', 500, 'SERVER_ERROR');
  }
}
