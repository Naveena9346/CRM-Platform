import request from 'supertest';
import app from '../app';
import { DealStage, UserRole } from '@crm/shared';

describe('Module 4: Sales Pipeline & Deal Management API Test Suite', () => {
  let authToken: string;
  let createdDealId: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email: `sales.mgr.${Date.now()}@crmplatform.com`,
        password: 'Password123!',
        firstName: 'Sales',
        lastName: 'Manager',
        role: UserRole.SALES_MANAGER,
      });
    authToken = res.body.data.token;
  });

  it('4.1 should create a deal in Prospecting stage', async () => {
    const res = await request(app)
      .post('/api/v1/deals')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Enterprise Cloud Migration Deal',
        amount: 250000,
        stage: DealStage.PROSPECTING,
        probability: 20,
        expectedCloseDate: '2026-12-31',
        ownerId: 'placeholder-owner-id',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.stage).toBe(DealStage.PROSPECTING);
    createdDealId = res.body.data.id;
  });

  it('4.2 should transition deal stage to Negotiation and recalculate win probability', async () => {
    const res = await request(app)
      .patch(`/api/v1/deals/${createdDealId}/stage`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        stage: DealStage.NEGOTIATION,
        probability: 80,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.stage).toBe(DealStage.NEGOTIATION);
    expect(res.body.data.probability).toBe(80);
  });
});
