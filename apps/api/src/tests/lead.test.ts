import request from 'supertest';
import app from '../app';
import { LeadSource, LeadStatus, UserRole } from '@crm/shared';

describe('Module 3: Lead Management API Test Suite', () => {
  let authToken: string;
  let createdLeadId: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email: `lead.rep.${Date.now()}@crmplatform.com`,
        password: 'Password123!',
        firstName: 'Lead',
        lastName: 'Rep',
        role: UserRole.SALES_REPRESENTATIVE,
      });
    authToken = res.body.data.token;
  });

  it('3.1 should create a new qualified sales lead', async () => {
    const res = await request(app)
      .post('/api/v1/leads')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Global ERP Integration Lead',
        firstName: 'David',
        lastName: 'Warner',
        email: 'dwarner@globalerp.io',
        phone: '+1 555-9090',
        companyName: 'Global ERP Solutions',
        source: LeadSource.WEBSITE,
        status: LeadStatus.QUALIFIED,
        score: 90,
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Global ERP Integration Lead');
    createdLeadId = res.body.data.id;
  });

  it('3.2 should convert lead into customer and contact', async () => {
    const res = await request(app)
      .post(`/api/v1/leads/${createdLeadId}/convert`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        leadId: createdLeadId,
        createDeal: true,
        dealTitle: 'Global ERP License Contract',
        dealAmount: 150000,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.lead.status).toBe(LeadStatus.CONVERTED);
    expect(res.body.data.customer).toBeDefined();
    expect(res.body.data.deal).toBeDefined();
  });
});
