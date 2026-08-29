import { z } from 'zod';
import {
  UserRole,
  LeadStatus,
  LeadSource,
  CustomerStatus,
  DealStage,
  TaskStatus,
  TaskPriority,
  SupportTicketStatus,
  SupportTicketPriority,
  CampaignStatus
} from '../enums';

/**
 * Auth Schemas
 */
export const LoginSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const RegisterUserSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(8, 'Password must be at least 8 characters with letters & numbers'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.nativeEnum(UserRole).default(UserRole.SALES_REPRESENTATIVE),
  phoneNumber: z.string().optional(),
  department: z.string().optional()
});

/**
 * Lead Schemas
 */
export const CreateLeadSchema = z.object({
  title: z.string().min(2, 'Lead title is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  companyName: z.string().optional(),
  source: z.nativeEnum(LeadSource).default(LeadSource.WEBSITE),
  status: z.nativeEnum(LeadStatus).default(LeadStatus.NEW),
  score: z.number().int().min(0).max(100).default(10),
  assignedToId: z.string().optional(),
  notes: z.string().optional()
});

export const UpdateLeadSchema = CreateLeadSchema.partial();

export const ConvertLeadSchema = z.object({
  leadId: z.string().min(1, 'Lead ID is required'),
  createDeal: z.boolean().default(true),
  dealTitle: z.string().optional(),
  dealAmount: z.number().positive().optional()
});

/**
 * Customer & Contact Schemas
 */
export const CreateCustomerSchema = z.object({
  name: z.string().min(2, 'Customer name is required'),
  companyId: z.string().optional(),
  accountOwnerId: z.string().min(1, 'Account owner ID is required'),
  status: z.nativeEnum(CustomerStatus).default(CustomerStatus.ACTIVE),
  lifetimeValue: z.number().min(0).default(0),
  industry: z.string().optional()
});

export const UpdateCustomerSchema = CreateCustomerSchema.partial();

export const CreateContactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  companyId: z.string().optional(),
  customerId: z.string().optional(),
  isPrimary: z.boolean().default(false)
});

export const UpdateContactSchema = CreateContactSchema.partial();

/**
 * Deal & Pipeline Schemas
 */
export const CreateDealSchema = z.object({
  title: z.string().min(2, 'Deal title is required'),
  amount: z.number().nonnegative('Amount must be non-negative'),
  stage: z.nativeEnum(DealStage).default(DealStage.PROSPECTING),
  probability: z.number().min(0).max(100).default(20),
  expectedCloseDate: z.string().or(z.date()),
  customerId: z.string().optional(),
  contactId: z.string().optional(),
  ownerId: z.string().min(1, 'Owner ID is required'),
  notes: z.string().optional()
});

export const UpdateDealSchema = CreateDealSchema.partial();

export const ChangeDealStageSchema = z.object({
  stage: z.nativeEnum(DealStage),
  probability: z.number().min(0).max(100).optional()
});

/**
 * Task Schemas
 */
export const CreateTaskSchema = z.object({
  title: z.string().min(2, 'Task title is required'),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).default(TaskStatus.PENDING),
  priority: z.nativeEnum(TaskPriority).default(TaskPriority.MEDIUM),
  dueDate: z.string().or(z.date()),
  assignedToId: z.string().min(1, 'Assignee ID is required'),
  relatedEntityType: z.enum(['LEAD', 'CUSTOMER', 'DEAL', 'TICKET']).optional(),
  relatedEntityId: z.string().optional()
});

export const UpdateTaskSchema = CreateTaskSchema.partial();

/**
 * Support Ticket Schemas
 */
export const CreateSupportTicketSchema = z.object({
  subject: z.string().min(3, 'Ticket subject is required'),
  description: z.string().min(5, 'Ticket description is required'),
  priority: z.nativeEnum(SupportTicketPriority).default(SupportTicketPriority.MEDIUM),
  category: z.string().min(1, 'Category is required'),
  customerId: z.string().min(1, 'Customer ID is required'),
  contactId: z.string().optional(),
  assignedAgentId: z.string().optional()
});

export const UpdateSupportTicketSchema = CreateSupportTicketSchema.partial();

/**
 * Campaign Schemas
 */
export const CreateCampaignSchema = z.object({
  name: z.string().min(2, 'Campaign name is required'),
  subject: z.string().optional(),
  type: z.string().default('EMAIL'),
  status: z.nativeEnum(CampaignStatus).default(CampaignStatus.DRAFT),
  budget: z.number().nonnegative().default(0),
  targetSegment: z.string().optional()
});

export const UpdateCampaignSchema = CreateCampaignSchema.partial();

/**
 * Pagination Request Schema
 */
export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});
