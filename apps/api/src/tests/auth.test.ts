import request from 'supertest';
import app from '../app';
import { UserRole } from '@crm/shared';

describe('Module 1: Authentication API Test Suite', () => {
  const testUser = {
    email: `test.user.${Date.now()}@crmplatform.com`,
    password: 'Password123!',
    firstName: 'Test',
    lastName: 'Agent',
    role: UserRole.SALES_REPRESENTATIVE,
  };

  let authToken: string;

  it('1.1 should register a new user successfully and return JWT token', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(testUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.token).toBeDefined();
    authToken = res.body.data.token;
  });

  it('1.2 should fail login with invalid password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: testUser.email,
        password: 'WrongPassword!',
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
  });

  it('1.3 should authenticate user with valid JWT token on /me endpoint', async () => {
    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe(testUser.email);
  });
});

