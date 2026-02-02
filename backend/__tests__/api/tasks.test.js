const request = require('supertest');
const app = require('../../src/app');
const { prisma } = require('../../src/config/database');
const bcrypt = require('bcrypt');

describe('Tasks API', () => {
  let authToken;
  let testUser;

  beforeAll(async () => {
    // Create test user
    const hashedPassword = await bcrypt.hash('Test123!@#', 10);
    testUser = await prisma.user.create({
      data: {
        username: 'taskstest',
        email: 'tasks@test.com',
        passwordHash: hashedPassword
      }
    });

    // Login to get token
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'tasks@test.com',
        password: 'Test123!@#'
      });
    authToken = loginResponse.body.token;
  });

  afterAll(async () => {
    await prisma.user.delete({ where: { id: testUser.id } });
    await prisma.$disconnect();
  });

  describe('GET /api/tasks', () => {
    it('should return user tasks', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .get('/api/tasks');

      expect(response.status).toBe(401);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Task',
          description: 'Test Description',
          priority: 'high',
          difficulty: 'hard'
        });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('Test Task');
      expect(response.body.priority).toBe('high');
      expect(response.body.xpReward).toBeGreaterThan(0);
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: '', // empty title
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Validation failed');
    });
  });

  describe('PATCH /api/tasks/:id/complete', () => {
    let task;

    beforeAll(async () => {
      // Create a task to complete
      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Task to Complete',
          difficulty: 'easy'
        });
      task = response.body;
    });

    it('should complete a task and award XP', async () => {
      const response = await request(app)
        .patch(`/api/tasks/${task.id}/complete`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.task.status).toBe('completed');
      expect(response.body.xpGained).toBeGreaterThan(0);
    });
  });
});