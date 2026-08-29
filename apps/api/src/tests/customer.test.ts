import request from 'supertest';
import app from '../app';
import { CustomerStatus, UserRole } from '@crm/shared';

describe('Module 2: Customer Management API Test Suite', () => {
  let authToken: string;
  let createdCustomerId: string;

  beforeAll(async () => {
    // Obtain valid token
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email: `customer.admin.${Date.now()}@crmplatform.com`,
        password: 'Password123!',
        firstName: 'Customer',
        lastName: 'Admin',
        role: UserRole.ADMIN,
      });
    authToken = res.body.data.token;
  });

  it('2.1 should create a new customer account successfully', async () => {
    const res = await request(app)
      .post('/api/v1/customers')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        name: 'Nexus Enterprise Global',
        status: CustomerStatus.ACTIVE,
        lifetimeValue: 75000,
        industry: 'FinTech',
        accountOwnerId: 'placeholder-owner-id',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Nexus Enterprise Global');
    createdCustomerId = res.body.data.id;
  });

  it('2.2 should retrieve paginated list of customers', async () => {
    const res = await request(app)
      .get('/api/v1/customers?page=1&limit=10')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data.data)).toBe(true);
  });
});
