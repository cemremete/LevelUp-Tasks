const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const { ACHIEVEMENTS } = require('../src/config/achievements');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // seed achievements
  console.log('Seeding achievements...');
  for (const achievement of ACHIEVEMENTS) {
    await prisma.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement
    });
  }
  console.log(`Seeded ${ACHIEVEMENTS.length} achievements`);

  // create a demo user for testing
  const demoPassword = await bcrypt.hash('demo123', 10);
  
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      username: 'demo_user',
      email: 'demo@example.com',
      passwordHash: demoPassword,
      totalXp: 1250,
      level: 3,
      currentStreak: 5,
      longestStreak: 12
    }
  });
  console.log(`Demo user created: ${demoUser.email}`);

  // create some sample tasks for demo user
  const sampleTasks = [
    { title: 'Complete project setup', priority: 'high', difficulty: 'medium', status: 'completed' },
    { title: 'Write unit tests', priority: 'medium', difficulty: 'hard', status: 'pending' },
    { title: 'Review pull requests', priority: 'low', difficulty: 'easy', status: 'pending' },
    { title: 'Update documentation', priority: 'medium', difficulty: 'easy', status: 'in_progress' },
    { title: 'Fix login bug', priority: 'urgent', difficulty: 'medium', status: 'pending' }
  ];

  for (const task of sampleTasks) {
    await prisma.task.create({
      data: {
        userId: demoUser.id,
        title: task.title,
        priority: task.priority,
        difficulty: task.difficulty,
        status: task.status,
        xpReward: task.difficulty === 'easy' ? 10 : task.difficulty === 'medium' ? 25 : task.difficulty === 'hard' ? 50 : 100
      }
    });
  }
  console.log(`Created ${sampleTasks.length} sample tasks`);

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
