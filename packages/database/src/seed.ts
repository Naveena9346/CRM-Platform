import { PrismaClient } from '@prisma/client';
import {
  UserRole,
  DealStage,
  LeadSource,
  LeadStatus,
  CustomerStatus,
  TaskPriority,
  TaskStatus,
  SupportTicketPriority,
  SupportTicketStatus,
  CampaignStatus
} from '@crm/shared';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Enterprise CRM Database Seeding...');

  // 1. Seed Pipeline Stages
  const pipelineStages = [
    { name: 'Prospecting', order: 1, defaultProbability: 10, stageKey: DealStage.PROSPECTING },
    { name: 'Qualification', order: 2, defaultProbability: 30, stageKey: DealStage.QUALIFICATION },
    { name: 'Proposal Sent', order: 3, defaultProbability: 60, stageKey: DealStage.PROPOSAL_SENT },
    { name: 'Negotiation', order: 4, defaultProbability: 80, stageKey: DealStage.NEGOTIATION },
    { name: 'Closed Won', order: 5, defaultProbability: 100, stageKey: DealStage.CLOSED_WON },
    { name: 'Closed Lost', order: 6, defaultProbability: 0, stageKey: DealStage.CLOSED_LOST },
  ];

  for (const stage of pipelineStages) {
    await prisma.pipelineStage.upsert({
      where: { stageKey: stage.stageKey },
      update: stage,
      create: stage,
    });
  }
  console.log('✅ Pipeline stages created.');

  // 2. Seed Users across all 7 Roles
  // Real Bcrypt Password hash for 'Password123!'
  const defaultPasswordHash = '$2a$10$qbBwPKOExzDD7oWXEbKrt.HIolATLZOoH1VAQei74XfZxQrrpo2Du';

  const usersData = [
    {
      email: 'superadmin@crmplatform.com',
      firstName: 'Super',
      lastName: 'Admin',
      role: UserRole.SUPER_ADMIN,
      department: 'Executive',
    },
    {
      email: 'admin@crmplatform.com',
      firstName: 'Sarah',
      lastName: 'Connor',
      role: UserRole.ADMIN,
      department: 'IT Operations',
    },
    {
      email: 'sales.manager@crmplatform.com',
      firstName: 'Michael',
      lastName: 'Scott',
      role: UserRole.SALES_MANAGER,
      department: 'Sales',
    },
    {
      email: 'sales.rep@crmplatform.com',
      firstName: 'Jim',
      lastName: 'Halpert',
      role: UserRole.SALES_REPRESENTATIVE,
      department: 'Sales',
    },
    {
      email: 'support.agent@crmplatform.com',
      firstName: 'Pam',
      lastName: 'Beesly',
      role: UserRole.CUSTOMER_SUPPORT_AGENT,
      department: 'Customer Service',
    },
    {
      email: 'marketing.manager@crmplatform.com',
      firstName: 'Dwight',
      lastName: 'Schrute',
      role: UserRole.MARKETING_MANAGER,
      department: 'Marketing',
    },
    {
      email: 'viewer@crmplatform.com',
      firstName: 'Ryan',
      lastName: 'Howard',
      role: UserRole.VIEWER,
      department: 'Auditing',
    },
  ];

  const createdUsers: Record<string, string> = {};

  for (const u of usersData) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { passwordHash: defaultPasswordHash },
      create: {
        email: u.email,
        passwordHash: defaultPasswordHash,
        firstName: u.firstName,
        lastName: u.lastName,
        role: u.role,
        department: u.department,
        isActive: true,
      },
    });
    createdUsers[u.role] = user.id;
  }
  console.log('✅ Users seeded across all 7 RBAC roles.');

  // 3. Seed Companies
  const company = await prisma.company.create({
    data: {
      name: 'Acme Global Corp',
      domain: 'acmeglobal.com',
      industry: 'Enterprise Software',
      employeeCount: 500,
      annualRevenue: 50000000,
      phone: '+1 555-0199',
      address: '100 Corporate Parkway',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
    },
  });

  // 4. Seed Customers & Contacts
  const customer = await prisma.customer.create({
    data: {
      name: 'Acme Global Account',
      status: CustomerStatus.ACTIVE,
      lifetimeValue: 125000.0,
      industry: 'Enterprise Software',
      companyId: company.id,
      accountOwnerId: createdUsers[UserRole.SALES_REPRESENTATIVE],
    },
  });

  const contact = await prisma.contact.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'johndoe@acmeglobal.com',
      phone: '+1 555-0122',
      jobTitle: 'VP of Technology',
      isPrimary: true,
      companyId: company.id,
      customerId: customer.id,
    },
  });

  // 5. Seed Leads
  await prisma.lead.createMany({
    data: [
      {
        title: 'Cloud Infrastructure Upgrade Project',
        firstName: 'Alice',
        lastName: 'Smith',
        email: 'alice.smith@techcorp.io',
        phone: '+1 555-8833',
        companyName: 'TechCorp Solutions',
        source: LeadSource.WEBSITE,
        status: LeadStatus.QUALIFIED,
        score: 85,
        assignedToId: createdUsers[UserRole.SALES_REPRESENTATIVE],
        notes: 'Requested demo for enterprise cloud suite.',
      },
      {
        title: 'Security Compliance Audit Software',
        firstName: 'Robert',
        lastName: 'Johnson',
        email: 'rjohnson@cybersecure.org',
        phone: '+1 555-4411',
        companyName: 'CyberSecure Systems',
        source: LeadSource.EMAIL_CAMPAIGN,
        status: LeadStatus.NEW,
        score: 45,
        assignedToId: createdUsers[UserRole.SALES_REPRESENTATIVE],
        notes: 'Inbound inquiry from Q3 newsletter.',
      },
    ],
  });

  // 6. Seed Deals
  await prisma.deal.create({
    data: {
      title: 'Acme Global Annual License Renewal',
      amount: 125000.0,
      stage: DealStage.NEGOTIATION,
      probability: 80,
      expectedCloseDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      customerId: customer.id,
      contactId: contact.id,
      ownerId: createdUsers[UserRole.SALES_REPRESENTATIVE],
      notes: 'Finalizing legal terms and procurement signoff.',
    },
  });

  // 7. Seed Tasks
  await prisma.task.create({
    data: {
      title: 'Schedule Contract Review Call with Acme VP',
      description: 'Prepare contract proposal deck and SLA specs.',
      status: TaskStatus.PENDING,
      priority: TaskPriority.HIGH,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      assignedToId: createdUsers[UserRole.SALES_REPRESENTATIVE],
      creatorId: createdUsers[UserRole.SALES_MANAGER],
      relatedEntityType: 'CUSTOMER',
      relatedEntityId: customer.id,
    },
  });

  // 8. Seed Support Ticket
  await prisma.supportTicket.create({
    data: {
      ticketNumber: 'TCK-1001',
      subject: 'API Integration Timeout on Endpoint /v1/leads',
      description: 'Experiencing intermittent 504 Gateway Timeout during peak hours.',
      status: SupportTicketStatus.IN_PROGRESS,
      priority: SupportTicketPriority.HIGH,
      category: 'Technical Support',
      customerId: customer.id,
      contactId: contact.id,
      assignedAgentId: createdUsers[UserRole.CUSTOMER_SUPPORT_AGENT],
      slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  // 9. Seed Marketing Campaign
  await prisma.campaign.create({
    data: {
      name: 'Q3 Enterprise Product Launch Campaign',
      subject: 'Streamline Your Sales Operations with New CRM Features',
      type: 'EMAIL',
      status: CampaignStatus.ACTIVE,
      budget: 15000.0,
      spent: 8500.0,
      targetSegment: 'VP of Sales & IT Directors',
      emailsSent: 5000,
      emailsOpened: 2450,
      emailsClicked: 980,
      leadsGenerated: 125,
      creatorId: createdUsers[UserRole.MARKETING_MANAGER],
    },
  });

  console.log('✅ Enterprise CRM Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Database seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
