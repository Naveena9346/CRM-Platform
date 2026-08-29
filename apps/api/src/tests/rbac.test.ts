import request from 'supertest';
import app from '../app';
import { UserRole } from '@crm/shared';

describe('Module 5: Role-Based Authorization (RBAC) Security Test Suite', () => {
  let viewerToken: string;
  let adminToken: string;

  beforeAll(async () => {
    // 1. Create Viewer User
    const resViewer = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email: `viewer.user.${Date.now()}@crmplatform.com`,
        password: 'Password123!',
        firstName: 'Read',
        lastName: 'Only',
        role: UserRole.VIEWER,
      });
    viewerToken = resViewer.body.data.token;

    // 2. Create Admin User
    const resAdmin = await request(app)
      .post('/api/v1/auth/register')
      .send({
        email: `admin.user.${Date.now()}@crmplatform.com`,
        password: 'Password123!',
        firstName: 'System',
        lastName: 'Admin',
        role: UserRole.ADMIN,
      });
    adminToken = resAdmin.body.data.token;
  });

  it('5.1 should DENY Viewer role from creating a new Customer account (403 Forbidden)', async () => {
    const res = await request(app)
      .post('/api/v1/customers')
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({
        name: 'Unauthorized Customer Creation Attempt',
        status: 'ACTIVE',
        accountOwnerId: 'owner-id',
      });

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('5.2 should ALLOW Admin role from accessing system audit logs', async () => {
    const res = await request(app)
      .get('/api/v1/audit/logs')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
