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
  CampaignStatus,
  ActivityType,
  AuditAction
} from '../enums';

/**
 * System User Entity
 */
export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string | null;
  phoneNumber?: string | null;
  isActive: boolean;
  department?: string | null;
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Company Entity
 */
export interface ICompany {
  id: string;
  name: string;
  domain?: string | null;
  industry?: string | null;
  employeeCount?: number | null;
  annualRevenue?: number | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  zipCode?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Contact Entity (Associated with Customer or Company)
 */
export interface IContact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  jobTitle?: string | null;
  companyId?: string | null;
  customerId?: string | null;
  company?: ICompany | null;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Customer Account Entity
 */
export interface ICustomer {
  id: string;
  name: string;
  companyId?: string | null;
  company?: ICompany | null;
  accountOwnerId: string;
  accountOwner?: IUser | null;
  status: CustomerStatus;
  lifetimeValue: number;
  industry?: string | null;
  contacts?: IContact[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Lead Entity
 */
export interface ILead {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  source: LeadSource;
  status: LeadStatus;
  score: number;
  assignedToId?: string | null;
  assignedTo?: IUser | null;
  notes?: string | null;
  convertedCustomerId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Deal / Opportunity Entity
 */
export interface IDeal {
  id: string;
  title: string;
  amount: number;
  stage: DealStage;
  probability: number; // 0 - 100
  expectedCloseDate: Date;
  actualCloseDate?: Date | null;
  customerId?: string | null;
  customer?: ICustomer | null;
  contactId?: string | null;
  contact?: IContact | null;
  ownerId: string;
  owner?: IUser | null;
  pipelineStageId?: string | null;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Pipeline Stage Entity
 */
export interface IPipelineStage {
  id: string;
  name: string;
  order: number;
  defaultProbability: number;
  stageKey: DealStage;
}

/**
 * Task & Follow-up Entity
 */
export interface ITask {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date;
  assignedToId: string;
  assignedTo?: IUser | null;
  creatorId: string;
  creator?: IUser | null;
  relatedEntityType?: 'LEAD' | 'CUSTOMER' | 'DEAL' | 'TICKET' | null;
  relatedEntityId?: string | null;
  completedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Activity Timeline Log Entity
 */
export interface IActivity {
  id: string;
  type: ActivityType;
  subject: string;
  description?: string | null;
  performedById: string;
  performedBy?: IUser | null;
  entityType: 'LEAD' | 'CUSTOMER' | 'DEAL' | 'TICKET' | 'CONTACT';
  entityId: string;
  metadata?: Record<string, any> | null;
  createdAt: Date;
}

/**
 * Support Ticket Entity
 */
export interface ISupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  description: string;
  status: SupportTicketStatus;
  priority: SupportTicketPriority;
  category: string;
  customerId: string;
  customer?: ICustomer | null;
  contactId?: string | null;
  contact?: IContact | null;
  assignedAgentId?: string | null;
  assignedAgent?: IUser | null;
  slaDeadline?: Date | null;
  resolvedAt?: Date | null;
  closedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Marketing Campaign Entity
 */
export interface ICampaign {
  id: string;
  name: string;
  subject?: string | null;
  type: string;
  status: CampaignStatus;
  budget: number;
  spent: number;
  startDate?: Date | null;
  endDate?: Date | null;
  targetSegment?: string | null;
  emailsSent: number;
  emailsOpened: number;
  emailsClicked: number;
  leadsGenerated: number;
  creatorId: string;
  creator?: IUser | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * System Audit Log Entity
 */
export interface IAuditLog {
  id: string;
  action: AuditAction;
  entityName: string;
  entityId?: string | null;
  performedById: string;
  performedBy?: IUser | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  changesJson?: string | null;
  createdAt: Date;
}

/**
 * Paginated Standard API Response Format
 */
export interface IPaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

/**
 * Standard API Response Envelope
 */
export interface IApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: {
    code: string;
    details?: any;
  };
  timestamp: string;
}
