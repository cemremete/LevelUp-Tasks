const { prisma } = require('../config/database');
const gamificationService = require('../services/gamificationService');
const { calculateLevel, getXPForLevel } = require('../utils/xpCalculator');

describe('Gamification Service', () => {
  let testUser;

  beforeAll(async () => {
    // Clean up any existing test user
    await prisma.user.deleteMany({
      where: { email: { contains: 'gamification@test.com' } }
    });

    // Create test user
    testUser = await prisma.user.create({
      data: {
        username: 'gamificationtest',
        email: 'gamification@test.com',
        passwordHash: 'hashed',
        totalXp: 500,
        level: 2
      }
    });
  });

  afterAll(async () => {
    // Clean up test user
    await prisma.user.delete({ where: { id: testUser.id } });
    await prisma.$disconnect();
  });

  describe('getXpDetails', () => {
    it('should return correct XP details', async () => {
      const details = await gamificationService.getXpDetails(testUser.id);

      expect(details).toHaveProperty('totalXp', 500);
      expect(details).toHaveProperty('level', 2);
      expect(details).toHaveProperty('currentLevelXp');
      expect(details).toHaveProperty('nextLevelXp');
      expect(details).toHaveProperty('xpToNextLevel');
      expect(details).toHaveProperty('progressPercent');
      expect(details.progressPercent).toBeGreaterThanOrEqual(0);
      expect(details.progressPercent).toBeLessThanOrEqual(100);
    });

    it('should throw error for non-existent user', async () => {
      await expect(
        gamificationService.getXpDetails('non-existent-id')
      ).rejects.toThrow('User not found');
    });
  });

  describe('getLevelInfo', () => {
    beforeAll(async () => {
      // Create some tasks for the user
      await prisma.task.createMany({
        data: [
          {
            userId: testUser.id,
            title: 'Test Task 1',
            status: 'completed',
            xpReward: 50,
            difficulty: 'easy',
            priority: 'low'
          },
          {
            userId: testUser.id,
            title: 'Test Task 2',
            status: 'completed',
            xpReward: 75,
            difficulty: 'medium',
            priority: 'medium'
          }
        ]
      });
    });

    it('should return level info with XP breakdown', async () => {
      const info = await gamificationService.getLevelInfo(testUser.id);

      expect(info).toHaveProperty('level');
      expect(info).toHaveProperty('totalXp');
      expect(info).toHaveProperty('xpFromTasks');
      expect(info).toHaveProperty('xpFromAchievements');
      expect(info.xpFromTasks).toBeGreaterThanOrEqual(125); // 50 + 75
    });
  });

  describe('getDailyQuest', () => {
    it('should return daily quest with progress', async () => {
      const quest = await gamificationService.getDailyQuest(testUser.id);

      expect(quest).toHaveProperty('name');
      expect(quest).toHaveProperty('description');
      expect(quest).toHaveProperty('progress');
      expect(quest).toHaveProperty('target');
      expect(quest).toHaveProperty('xpReward');
      expect(quest).toHaveProperty('isComplete');
      expect(quest).toHaveProperty('resetsIn');
      expect(quest.target).toBe(5);
    });

    it('should show correct completion status', async () => {
      const quest = await gamificationService.getDailyQuest(testUser.id);
      
      if (quest.progress >= quest.target) {
        expect(quest.isComplete).toBe(true);
      } else {
        expect(quest.isComplete).toBe(false);
      }
    });
  });

  describe('XP Calculator', () => {
    it('should calculate correct level from XP', () => {
      expect(calculateLevel(0)).toBe(1);
      expect(calculateLevel(100)).toBe(1);
      expect(calculateLevel(400)).toBe(2);
      expect(calculateLevel(900)).toBe(3);
      expect(calculateLevel(10000)).toBe(10);
    });

    it('should calculate correct XP for level', () => {
      expect(getXPForLevel(1)).toBe(100);
      expect(getXPForLevel(2)).toBe(400);
      expect(getXPForLevel(3)).toBe(900);
      expect(getXPForLevel(10)).toBe(10000);
    });

    it('should maintain level-XP relationship', () => {
      for (let level = 1; level <= 20; level++) {
        const xp = getXPForLevel(level);
        const calculatedLevel = calculateLevel(xp);
        expect(calculatedLevel).toBe(level);
      }
    });
  });
});
