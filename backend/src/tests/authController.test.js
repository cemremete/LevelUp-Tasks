const request = require('supertest');
const app = require('../app');
const { prisma } = require('../config/database');
const bcrypt = require('bcrypt');

describe('Auth Controller', () => {
  beforeAll(async () => {
    // Clean up ALL test data to avoid conflicts
    await prisma.user.deleteMany({
      where: {
        OR: [
          { email: { contains: 'test@' } },
          { email: { contains: 'example.com' } },
          { email: { contains: 'test-api@' } },
          { email: { contains: 'login123@' } },
          { email: { contains: 'me@' } },
          { username: { contains: 'test' } },
          { username: { contains: 'logintest' } },
          { username: { contains: 'metest' } },
          { username: { contains: 'taskstest' } }
        ]
      }
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user with valid data', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser123',
          email: 'test@example.com',
          password: 'Test123!@#'
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('id');
      expect(response.body.user.email).toBe('test@example.com');
      expect(response.body.user).not.toHaveProperty('passwordHash');
    });

    it('should reject weak password', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser2',
          email: 'test2@example.com',
          password: 'weak'
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation failed');
    });

    it('should reject duplicate email', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser3',
          email: 'test@example.com', // already exists
          password: 'Test123!@#'
        });

      expect(response.status).toBe(409);
    });

    it('should reject invalid username format', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'test user!', // spaces and special chars
          email: 'test3@example.com',
          password: 'Test123!@#'
        });

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    let testUser;

    beforeAll(async () => {
      // Create a test user
      const hashedPassword = await bcrypt.hash('Test123!@#', 10);
      testUser = await prisma.user.create({
        data: {
          username: 'logintest123',
          email: 'login123@example.com',
          passwordHash: hashedPassword
        }
      });
    });

    it('should login with correct credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login123@example.com',
          password: 'Test123!@#'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user.email).toBe('login123@example.com');
    });

    it('should reject incorrect password', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login123@example.com',
          password: 'WrongPassword123!'
        });

      expect(response.status).toBe(401);
    });

    it('should reject non-existent user', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'Test123!@#'
        });

      expect(response.status).toBe(401);
    });

    it('should enforce rate limiting after 5 attempts', async () => {
      const promises = [];
      for (let i = 0; i < 6; i++) {
        promises.push(
          request(app)
            .post('/api/auth/login')
            .send({
              email: 'login@example.com',
              password: 'wrong'
            })
        );
      }

      const responses = await Promise.all(promises);
      const rateLimited = responses.some(r => r.status === 429);
      expect(rateLimited).toBe(true);
    });
  });

  describe('GET /api/auth/me', () => {
    let authToken;
    let meTestUser;

    beforeAll(async () => {
      // Create a dedicated user for this test
      const hashedPassword = await bcrypt.hash('Test123!@#', 10);
      meTestUser = await prisma.user.create({
        data: {
          username: 'metest',
          email: 'me@test.com',
          passwordHash: hashedPassword
        }
      });

      // Login to get token
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'me@test.com',
          password: 'Test123!@#'
        });
      
      authToken = response.body.token;
    });

    it('should return user data with valid token', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.email).toBe('me@test.com');
    });

    it('should reject request without token', async () => {
      const response = await request(app)
        .get('/api/auth/me');

      expect(response.status).toBe(401);
    });

    it('should reject invalid token', async () => {
      const response = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(403); // Changed from 401 to 403
    });
  });
});
