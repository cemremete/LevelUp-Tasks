const logger = require('./logger');

const requiredEnvVars = [
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
  'PORT',
  'CLIENT_URL'
];

function validateEnv() {
  const missing = [];
  
  for (const varName of requiredEnvVars) {
    if (!process.env[varName]) {
      missing.push(varName);
    }
  }

  if (missing.length > 0) {
    logger.error('Missing required environment variables:', { missing });
    console.error('\n❌ Missing required environment variables:');
    missing.forEach(v => console.error(`   - ${v}`));
    console.error('\nPlease check your .env file\n');
    process.exit(1);
  }

  // Validate JWT_SECRET strength
  if (process.env.JWT_SECRET.length < 32) {
    logger.warn('JWT_SECRET is too short, should be at least 32 characters');
    console.warn('⚠️  JWT_SECRET is too short, should be at least 32 characters for production');
  }

  // Validate PORT is a number
  const port = parseInt(process.env.PORT);
  if (isNaN(port) || port < 1 || port > 65535) {
    logger.error('PORT must be a valid number between 1 and 65535');
    console.error('❌ PORT must be a valid number between 1 and 65535');
    process.exit(1);
  }

  logger.info('Environment variables validated successfully');
  console.log('✅ Environment variables validated');
}

module.exports = { validateEnv };
